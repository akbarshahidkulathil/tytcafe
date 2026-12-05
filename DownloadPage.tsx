import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Download, FileArchive, FileCode2, LoaderCircle } from "lucide-react";
import {
  formatDownloadSize,
  prepareWebsiteHtml,
  prepareWebsiteProject,
  readWebsiteDownloadManifest,
  type PreparedWebsiteFile,
  type WebsiteDownloadManifest,
  type WebsiteDownloadProgress,
} from "../utils/downloads";

type FileKind = "html" | "zip";
type FileState = {
  status: "idle" | "preparing" | "ready" | "error";
  file?: PreparedWebsiteFile;
  progress?: WebsiteDownloadProgress;
  error?: string;
};

const attachments = [
  {
    kind: "html" as const,
    icon: FileCode2,
    name: "index.html",
    caption: "Easiest for GitHub",
    description: "Photos, logo, menu, fonts, styling, and scripts are embedded. The editable source is archived inside too. No extra folders are needed.",
    prepare: "Prepare HTML file",
    save: "Save index.html",
    open: "Open HTML in a new tab",
  },
  {
    kind: "zip" as const,
    icon: FileArchive,
    name: "TYT-Cafe-GitHub-Upload.zip",
    caption: "Complete editable project",
    description: "The finished website and the full editable React project, with all images, logo artwork, configuration, and publishing instructions. Extract the ZIP before uploading its contents.",
    prepare: "Prepare complete ZIP",
    save: "Save ZIP to your device",
    open: "Open ZIP in a new tab",
  },
];

export default function DownloadPage() {
  const [manifest, setManifest] = useState<WebsiteDownloadManifest | null>(null);
  const [metadataError, setMetadataError] = useState("");
  const [files, setFiles] = useState<Record<FileKind, FileState>>({ html: { status: "idle" }, zip: { status: "idle" } });
  const preparation = useRef<AbortController | null>(null);
  const preparedUrls = useRef(new Set<string>());
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = files.html.status === "preparing" || files.zip.status === "preparing";

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Download Website | TYT Cafe";
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    const controller = new AbortController();
    const urls = preparedUrls.current;
    readWebsiteDownloadManifest(controller.signal).then(setManifest).catch((error) => {
      if (!controller.signal.aborted) setMetadataError(error instanceof Error ? error.message : "The bundled files are not ready.");
    });
    return () => {
      controller.abort();
      preparation.current?.abort();
      for (const url of urls) URL.revokeObjectURL(url);
      document.title = previousTitle;
    };
  }, []);

  async function prepare(kind: FileKind) {
    if (preparation.current) return;
    const controller = new AbortController();
    preparation.current = controller;
    setFiles((current) => ({ ...current, [kind]: { status: "preparing" } }));
    try {
      const details = await readWebsiteDownloadManifest(controller.signal);
      setManifest(details);
      const options = {
        signal: controller.signal,
        onProgress: (progress: WebsiteDownloadProgress) => {
          if (!controller.signal.aborted) {
            setFiles((current) => ({ ...current, [kind]: { status: "preparing", progress } }));
          }
        },
      };
      const file = kind === "html"
        ? await prepareWebsiteHtml(details, options)
        : await prepareWebsiteProject(details, options);
      if (controller.signal.aborted) {
        URL.revokeObjectURL(file.url);
        return;
      }
      preparedUrls.current.add(file.url);
      setFiles((current) => ({ ...current, [kind]: { status: "ready", file } }));
    } catch (error) {
      if (!controller.signal.aborted) {
        setFiles((current) => ({ ...current, [kind]: {
          status: "error",
          error: error instanceof Error ? error.message : "The file could not be assembled. Reload the updated preview.",
        } }));
      }
    } finally {
      if (preparation.current === controller) preparation.current = null;
    }
  }

  return (
    <main id="download" className="min-h-[calc(100svh-104px)] scroll-mt-[104px] bg-cream-50 grain">
      <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-7 sm:px-8 sm:pb-16 sm:pt-10">
        <a href="#top" className="group inline-flex items-center gap-2 text-xs font-medium text-cocoa-600 hover:text-cocoa-950">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to the cafe
        </a>

        <div className="mb-8 mt-7 max-w-[700px] sm:mb-10 sm:mt-9">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-600">Files included in this preview</p>
          <h1 ref={heading} tabIndex={-1} className="font-display text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.05em] text-cocoa-950 outline-none sm:text-[4rem]">
            TYT Cafe.<br />Ready to download.
          </h1>
          <p className="mt-5 max-w-[560px] text-[13px] leading-relaxed text-cocoa-600 sm:text-sm">
            Both files are built here on your device, with no separate download server. Prepare the file you want, then click Save.
          </p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2 sm:gap-5">
          {attachments.map((attachment) => {
            const state = files[attachment.kind];
            const progress = state.progress;
            const percent = progress ? Math.min(100, Math.floor(progress.receivedBytes / progress.totalBytes * 100)) : 0;
            const progressLabel = progress?.phase === "building" ? "Building ZIP on your device..."
              : progress?.phase === "verifying" ? "Checking file integrity..." : "Assembling bundled file...";
            const size = manifest ? (attachment.kind === "html" ? manifest.singleFileBytes : manifest.bytes) : undefined;
            const primary = attachment.kind === "html";

            return (
              <article key={attachment.kind} aria-label={primary ? "Single-file website attachment" : "Complete project ZIP attachment"} className={`flex flex-col rounded-[24px] border border-cocoa-900/15 p-5 sm:p-7 ${primary ? "bg-cream-100" : "bg-cream-50"}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${primary ? "bg-cocoa-950 text-cream-50" : "bg-cream-200 text-cocoa-800"}`}>
                    <attachment.icon size={23} strokeWidth={1.6} />
                  </span>
                  <span className={`pt-1 text-[9px] font-bold uppercase tracking-[0.15em] ${primary ? "text-terracotta-600" : "text-cocoa-500"}`}>{attachment.caption}</span>
                </div>
                <h2 className={`mt-5 break-words font-display font-semibold tracking-[-0.04em] text-cocoa-950 ${primary ? "text-[1.8rem]" : "text-[1.25rem] sm:text-[1.5rem]"}`}>{attachment.name}</h2>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-cocoa-500">
                  {primary ? "HTML website" : "ZIP archive"}{size ? ` / ${formatDownloadSize(size)}` : " / Bundled with this app"}{!primary && manifest ? ` / ${manifest.files} files` : ""}
                </p>
                <p className="mb-6 mt-4 flex-1 text-[13px] leading-relaxed text-cocoa-600">{attachment.description}</p>

                {state.status === "preparing" && progress && (
                  <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between gap-3 text-[10px] text-cocoa-600"><span>{progressLabel}</span><span className="font-semibold tabular-nums">{percent}%</span></div>
                    <div role="progressbar" aria-label={`Preparing ${attachment.kind === "html" ? "HTML" : "ZIP"} file`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={progressLabel} className="h-1.5 overflow-hidden rounded-full bg-cream-200">
                      <div className="h-full rounded-full bg-cocoa-800 transition-[width] duration-150 motion-reduce:transition-none" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                )}

                {state.status === "ready" && state.file ? (
                  <a href={state.file.url} download={state.file.filename} className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-cocoa-950 px-5 text-[13px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa-950">
                    <Download size={17} />{attachment.save}
                  </a>
                ) : (
                  <button type="button" onClick={() => prepare(attachment.kind)} disabled={busy || Boolean(metadataError)} aria-busy={state.status === "preparing"} className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa-950 disabled:cursor-wait disabled:opacity-60 ${primary ? "bg-cocoa-950 text-cream-50 hover:bg-cocoa-800" : "border border-cocoa-900/30 text-cocoa-900 hover:border-cocoa-900 hover:bg-cream-100"}`}>
                    {state.status === "preparing" ? <LoaderCircle size={17} className="motion-safe:animate-spin" /> : <Download size={17} />}
                    {state.status === "preparing" ? "Preparing on your device..." : state.status === "error" ? "Try preparation again" : attachment.prepare}
                  </button>
                )}

                <p className="mt-3 flex min-h-8 items-center justify-center text-center text-[10px] leading-relaxed text-cocoa-500" aria-live="polite">
                  {state.status === "ready" ? <><Check size={12} className="mr-1.5 shrink-0 text-sage-500" />File ready. Click Save above to download.</> : state.status === "preparing" ? "Working locally. No download URLs are used." : "Included in this app. No /downloads route required."}
                </p>
                {state.status === "ready" && state.file && (
                  <a href={state.file.url} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center justify-center gap-1.5 text-[11px] font-medium text-cocoa-600 underline underline-offset-4 hover:text-cocoa-950">{attachment.open}<ArrowUpRight size={12} /></a>
                )}
                {state.status === "error" && <p role="alert" className="mt-2 text-center text-xs leading-relaxed text-terracotta-600">{state.error}</p>}
              </article>
            );
          })}
        </div>

        {metadataError && <p role="alert" className="mt-4 text-xs text-terracotta-600">{metadataError}</p>}

        <section aria-labelledby="publish-steps" className="mt-9 border-t border-cocoa-900/15 pt-6 sm:mt-10">
          <h2 id="publish-steps" className="font-display text-xl font-semibold tracking-[-0.025em] text-cocoa-950">Publish your single-file website</h2>
          <ol className="mt-5 grid list-none gap-4 text-[12px] leading-relaxed text-cocoa-600 sm:grid-cols-3 sm:gap-7">
            <li className="flex items-start gap-3"><span className="font-display text-lg font-semibold leading-snug text-terracotta-600">01</span><span>Prepare the HTML file, then click <strong className="font-semibold text-cocoa-900">Save index.html</strong>.</span></li>
            <li className="flex items-start gap-3"><span className="font-display text-lg font-semibold leading-snug text-terracotta-600">02</span><span>Upload that file to the <strong className="font-semibold text-cocoa-900">root of your public GitHub repository</strong>.</span></li>
            <li className="flex items-start gap-3"><span className="font-display text-lg font-semibold leading-snug text-terracotta-600">03</span><span>In <strong className="font-semibold text-cocoa-900">Settings &gt; Pages</strong>, choose Deploy from a branch, <strong>main</strong>, and <strong>/(root)</strong>.</span></li>
          </ol>
          <p className="mt-6 text-[11px] leading-relaxed text-cocoa-500">If your browser blocks Save, use the Open file link after preparation. The published cafe website does not show this download page.</p>
        </section>
      </div>
    </main>
  );
}