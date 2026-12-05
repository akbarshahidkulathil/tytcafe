"""Bundle complete website downloads into app modules, without public URLs."""

import base64
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
from urllib.request import Request, urlopen
import zipfile
import zlib


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / ".website-exports"
GENERATED = ROOT / "src" / "generated" / "website-export"
FILENAME = "TYT-Cafe-GitHub-Upload.zip"
CHUNK_BYTES = 32 * 1024
SOURCE_ENTRIES = [
    ".github", ".gitignore", "GITHUB-UPLOAD.md", "README.md", "START-HERE.md",
    "index.html", "package.json", "package-lock.json", "tsconfig.json",
    "vite.config.ts", "public", "scripts", "src",
]

FONT_STYLESHEET = (
    "https://fonts.googleapis.com/css2?"
    "family=Bricolage+Grotesque:opsz,wght@12..96,400..800&"
    "family=DM+Sans:opsz,wght@9..40,400..700&"
    "family=Caveat:wght@500..700&display=swap"
)
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)


def empty_metadata():
    return {
        "format": "tyt-cafe-bundled-v1", "available": False,
        "filename": FILENAME, "bytes": 0, "files": 0, "sha256": "",
        "singleFile": "index.html", "singleFileBytes": 0, "singleFileSha256": "",
        "compressedBytes": 0, "compressedSha256": "", "chunkCount": 0,
    }


def metadata_module(metadata):
    return "const metadata = " + json.dumps(metadata, indent=2) + " as const;\n\nexport default metadata;\n"


def read_url(url):
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=45) as response:
        return response.read()


def embedded_fonts():
    cache = ROOT / ".export-cache"
    stylesheet = cache / "embedded-fonts.css"
    licenses = cache / "font-licenses.json"
    if stylesheet.is_file() and licenses.is_file():
        return stylesheet.read_text(encoding="utf-8"), json.loads(licenses.read_text())

    css = read_url(FONT_STYLESHEET).decode("utf-8")
    font_urls = set(re.findall(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", css))
    if not font_urls:
        raise RuntimeError("No font files were returned for the website export.")
    for url in sorted(font_urls):
        data = base64.b64encode(read_url(url)).decode("ascii")
        css = css.replace(url, f"data:font/woff2;base64,{data}")
    font_licenses = {}
    for family in ["bricolagegrotesque", "caveat", "dmsans"]:
        url = f"https://raw.githubusercontent.com/google/fonts/main/ofl/{family}/OFL.txt"
        font_licenses[family] = read_url(url).decode("utf-8")
    cache.mkdir(parents=True, exist_ok=True)
    stylesheet.write_text(css, encoding="utf-8")
    licenses.write_text(json.dumps(font_licenses), encoding="utf-8")
    return css, font_licenses


def source_snapshot():
    source = {}
    for entry in SOURCE_ENTRIES:
        path = ROOT / entry
        candidates = sorted(path.rglob("*")) if path.is_dir() else [path]
        for file in candidates:
            if not file.is_file() or file.is_symlink() or GENERATED in file.parents:
                continue
            relative = file.relative_to(ROOT)
            if relative.parts[:2] == ("public", "downloads"):
                continue
            if any(part in {"node_modules", "__pycache__", ".git", "dist"} for part in relative.parts):
                continue
            if file.name.startswith(".env"):
                continue
            source[relative.as_posix()] = file.read_bytes()

    # Small export stubs keep the editable project buildable without recursively
    # archiving its own download data. Regeneration restores the preview bundle.
    source["src/generated/website-export/metadata.ts"] = metadata_module(empty_metadata()).encode()
    source["src/generated/website-export/payload.ts"] = b"const parts: string[] = [];\nexport default parts;\n"
    return source


def single_html(source):
    page = (ROOT / "dist" / "index.html").read_text(encoding="utf-8")
    if len(page.encode()) > 2 * 1024 * 1024:
        raise RuntimeError("The cafe export still contains preview download data. Check the export build flag.")
    fonts, licenses = embedded_fonts()
    page, imports = re.subn(
        r'@import\s*[\"\']https://fonts\.googleapis\.com/[^\"\']+[\"\'];',
        lambda match: fonts,
        page,
    )
    if imports != 1:
        raise RuntimeError("Expected exactly one font import in the compiled website.")

    images = {}
    for file in sorted((ROOT / "public" / "images").glob("*.jpg")):
        images[f"/images/{file.name}"] = "data:image/jpeg;base64," + base64.b64encode(file.read_bytes()).decode("ascii")
    icon = base64.b64encode((ROOT / "public" / "favicon.svg").read_bytes()).decode("ascii")
    page = page.replace('href="./favicon.svg"', f'href="data:image/svg+xml;base64,{icon}"')

    source_buffer = io.BytesIO()
    with zipfile.ZipFile(source_buffer, "w") as archive:
        for name, data in sorted(source.items()):
            info = zipfile.ZipInfo(name, (2024, 1, 1, 0, 0, 0))
            info.external_attr = 0o644 << 16
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    project = source_buffer.getvalue()
    editable_source = {
        "filename": "TYT-Cafe-Editable-Source.zip",
        "sha256": hashlib.sha256(project).hexdigest(),
        "zipBase64": base64.b64encode(project).decode("ascii"),
    }
    extra = (
        "\n<!-- Upload this file as index.html to your GitHub repository root. "
        "Images, fonts, styles, and scripts are embedded. The editable source is "
        "archived in #tyt-editable-source. -->\n"
        f"<script>globalThis.__TYT_EMBEDDED_ASSETS__={json.dumps(images)};</script>\n"
        '<script type="application/json" id="tyt-editable-source">' + json.dumps(editable_source) + "</script>\n"
        '<script type="application/json" id="tyt-font-licenses">' + json.dumps(licenses).replace("</", "<\\/") + "</script>\n"
    )
    page = page.replace("</head>", extra + "</head>", 1)
    if "fonts.googleapis.com" in page or "fonts.gstatic.com" in page:
        raise RuntimeError("A font dependency was not embedded in the website.")
    return page.encode("utf-8")


def main():
    GENERATED.mkdir(parents=True, exist_ok=True)
    if not (GENERATED / "metadata.ts").exists():
        (GENERATED / "metadata.ts").write_text(metadata_module(empty_metadata()))
    if not (GENERATED / "payload.ts").exists():
        (GENERATED / "payload.ts").write_text("const parts: string[] = [];\nexport default parts;\n")

    env = dict(os.environ, VITE_ENABLE_EXPORT_DOWNLOAD="false")
    subprocess.run(["npm", "run", "build", "--", "--base=./"], cwd=ROOT, env=env, check=True)
    source = source_snapshot()
    html = single_html(source)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    html_path = OUTPUT / "index.html"
    html_path.write_bytes(html)

    archive_path = OUTPUT / FILENAME
    result = subprocess.run(
        ["node", "scripts/create-website-archive.mjs", str(html_path), str(archive_path)],
        cwd=ROOT, check=True, capture_output=True, text=True,
    )
    archive_info = json.loads(result.stdout)
    archive_bytes = archive_path.read_bytes()
    with zipfile.ZipFile(io.BytesIO(archive_bytes)) as archive:
        if archive.testzip() is not None:
            raise RuntimeError("The project ZIP failed its integrity check.")
        required = {"index.html", ".nojekyll", "README.md", "editable-source/src/App.tsx", "editable-source/package-lock.json"}
        if not required.issubset(archive.namelist()):
            raise RuntimeError("The project ZIP is incomplete.")

    compressor = zlib.compressobj(level=9, wbits=-15)
    compressed = compressor.compress(html) + compressor.flush()
    parts_folder = GENERATED / "parts"
    parts_folder.mkdir(parents=True, exist_ok=True)
    imports = []
    names = []
    current_files = set()
    for index, offset in enumerate(range(0, len(compressed), CHUNK_BYTES)):
        name = f"part{index:04d}"
        encoded = base64.b64encode(compressed[offset:offset + CHUNK_BYTES]).decode("ascii")
        path = parts_folder / f"{name}.ts"
        path.write_text(f"const data: string = {json.dumps(encoded)};\nexport default data;\n", encoding="utf-8")
        current_files.add(path.name)
        imports.append(f'import {name} from "./parts/{name}";')
        names.append(name)
    for path in parts_folder.glob("part*.ts"):
        if path.name not in current_files:
            path.unlink()
    payload = "\n".join(imports) + "\n\nconst parts: string[] = [\n  " + ",\n  ".join(names) + "\n];\nexport default parts;\n"
    (GENERATED / "payload.ts").write_text(payload, encoding="utf-8")

    metadata = {
        "format": "tyt-cafe-bundled-v1", "available": True,
        "filename": FILENAME, "bytes": len(archive_bytes), "files": archive_info["files"],
        "sha256": hashlib.sha256(archive_bytes).hexdigest(),
        "singleFile": "index.html", "singleFileBytes": len(html),
        "singleFileSha256": hashlib.sha256(html).hexdigest(),
        "compressedBytes": len(compressed), "compressedSha256": hashlib.sha256(compressed).hexdigest(),
        "chunkCount": len(names),
    }
    (GENERATED / "metadata.ts").write_text(metadata_module(metadata), encoding="utf-8")
    (OUTPUT / "manifest.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
    print(f"\nBundled {len(names)} source modules. Download preparation uses zero HTTP requests.")
    print(f"HTML: {len(html):,} bytes; ZIP: {len(archive_bytes):,} bytes; {archive_info['files']} archive files.")
    print("Build the preview again to include the newly bundled download data.")


if __name__ == "__main__":
    main()