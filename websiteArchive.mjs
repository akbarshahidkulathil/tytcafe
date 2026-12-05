import { strFromU8, unzipSync, zipSync } from "fflate";

export function createWebsiteArchive(htmlBytes) {
  const html = strFromU8(htmlBytes);
  const embedded = html.match(/<script\b[^>]*\bid=["']tyt-editable-source["'][^>]*>([\s\S]*?)<\/script>/);
  if (!embedded) throw new Error("The bundled website is missing its editable project.");
  const project = JSON.parse(embedded[1]);
  if (typeof project.zipBase64 !== "string") throw new Error("The editable project could not be read.");

  const binary = globalThis.atob(project.zipBase64);
  const sourceZip = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) sourceZip[index] = binary.charCodeAt(index);
  const source = unzipSync(sourceZip);
  if (!source["src/App.tsx"] || !source["package-lock.json"] || !source["GITHUB-UPLOAD.md"]) {
    throw new Error("The bundled editable project is incomplete.");
  }

  const files = {
    "index.html": htmlBytes,
    ".nojekyll": new Uint8Array(0),
    "README.md": source["GITHUB-UPLOAD.md"],
    "favicon.svg": source["public/favicon.svg"],
  };

  for (const name of Object.keys(source).sort()) {
    if (name.startsWith("/") || name.includes("\\") || name.split("/").includes("..") || name.includes("\0")) {
      throw new Error("The editable project contains an invalid file path.");
    }
    if (name.endsWith("/")) continue;
    const data = source[name];
    files[`editable-source/${name}`] = /\.(jpe?g|png|woff2?|zip)$/i.test(name) ? [data, { level: 0 }] : data;
  }

  // Fixed local date fields make Node and browser exports byte-for-byte identical.
  const sortedFiles = Object.fromEntries(Object.entries(files).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
  const bytes = zipSync(sortedFiles, { level: 6, mtime: new Date(2024, 0, 1, 0, 0, 0) });
  return { bytes, files: Object.keys(sortedFiles).length };
}