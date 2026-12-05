import { inflateSync } from "fflate";
import bundledMetadata from "../generated/website-export/metadata";
import bundledParts from "../generated/website-export/payload";
import { createWebsiteArchive } from "./websiteArchive.mjs";

export const websiteDownloadsEnabled = bundledMetadata.available &&
  (import.meta as ImportMeta & { env?: { VITE_ENABLE_EXPORT_DOWNLOAD?: string } }).env
    ?.VITE_ENABLE_EXPORT_DOWNLOAD !== "false";

export type WebsiteDownloadManifest = {
  format: "tyt-cafe-bundled-v1";
  available: boolean;
  filename: "TYT-Cafe-GitHub-Upload.zip";
  bytes: number;
  files: number;
  sha256: string;
  singleFile: "index.html";
  singleFileBytes: number;
  singleFileSha256: string;
  compressedBytes: number;
  compressedSha256: string;
  chunkCount: number;
};

export type WebsiteDownloadProgress = {
  phase: "assembling" | "verifying" | "building";
  receivedBytes: number;
  totalBytes: number;
  completedParts: number;
  totalParts: number;
};

export type PreparedWebsiteFile = { url: string; filename: string; bytes: number };
export type WebsitePreparationOptions = {
  signal?: AbortSignal;
  onProgress?: (progress: WebsiteDownloadProgress) => void;
};

let verifiedHtml: Uint8Array<ArrayBuffer> | null = null;

function checkAborted(signal?: AbortSignal) {
  if (signal?.aborted) throw new DOMException("File preparation cancelled.", "AbortError");
}

const yieldToBrowser = () => new Promise<void>((resolve) => window.setTimeout(resolve, 0));

export async function readWebsiteDownloadManifest(signal?: AbortSignal): Promise<WebsiteDownloadManifest> {
  checkAborted(signal);
  const metadata: WebsiteDownloadManifest = bundledMetadata;
  if (!metadata.available || metadata.chunkCount !== bundledParts.length || metadata.compressedBytes <= 0) {
    throw new Error("The website files are not bundled in this build. Open the updated preview to download them.");
  }
  return metadata;
}

export function formatDownloadSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function verifyChecksum(bytes: Uint8Array<ArrayBuffer>, expected: string) {
  if (window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest("SHA-256", bytes.buffer);
    const actual = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
    if (actual !== expected) throw new Error("The bundled file did not pass its integrity check. Reload the updated preview.");
  }
}

function reportProgress(
  manifest: WebsiteDownloadManifest,
  options: WebsitePreparationOptions,
  phase: WebsiteDownloadProgress["phase"],
  receivedBytes = manifest.compressedBytes,
  completedParts = manifest.chunkCount,
) {
  checkAborted(options.signal);
  options.onProgress?.({
    phase, receivedBytes, totalBytes: manifest.compressedBytes,
    completedParts, totalParts: manifest.chunkCount,
  });
}

async function readBundledHtml(manifest: WebsiteDownloadManifest, options: WebsitePreparationOptions) {
  checkAborted(options.signal);
  if (verifiedHtml) {
    reportProgress(manifest, options, "verifying");
    return verifiedHtml;
  }

  const compressed = new Uint8Array(manifest.compressedBytes);
  let offset = 0;
  reportProgress(manifest, options, "assembling", 0, 0);

  // These strings are application modules, not files fetched from a public URL.
  for (let index = 0; index < bundledParts.length; index += 1) {
    checkAborted(options.signal);
    const binary = window.atob(bundledParts[index]);
    if (offset + binary.length > compressed.length) throw new Error("The bundled file data is incomplete. Reload the updated preview.");
    for (let byte = 0; byte < binary.length; byte += 1) compressed[offset + byte] = binary.charCodeAt(byte);
    offset += binary.length;
    reportProgress(manifest, options, "assembling", offset, index + 1);
    if (index % 8 === 7) await yieldToBrowser();
  }

  if (offset !== manifest.compressedBytes) throw new Error("The bundled file data is incomplete. Reload the updated preview.");
  reportProgress(manifest, options, "verifying");
  await yieldToBrowser();
  await verifyChecksum(compressed, manifest.compressedSha256);
  checkAborted(options.signal);
  const html = new Uint8Array(inflateSync(compressed));
  if (html.length !== manifest.singleFileBytes) throw new Error("The website file could not be reconstructed. Reload the updated preview.");
  await verifyChecksum(html, manifest.singleFileSha256);
  checkAborted(options.signal);
  verifiedHtml = html;
  return html;
}

export async function prepareWebsiteHtml(
  manifest: WebsiteDownloadManifest,
  options: WebsitePreparationOptions = {},
): Promise<PreparedWebsiteFile> {
  const html = await readBundledHtml(manifest, options);
  checkAborted(options.signal);
  return {
    url: URL.createObjectURL(new Blob([html.buffer], { type: "text/html;charset=utf-8" })),
    filename: "index.html",
    bytes: html.length,
  };
}

export async function prepareWebsiteProject(
  manifest: WebsiteDownloadManifest,
  options: WebsitePreparationOptions = {},
): Promise<PreparedWebsiteFile> {
  const html = await readBundledHtml(manifest, options);
  reportProgress(manifest, options, "building");
  await yieldToBrowser();
  checkAborted(options.signal);
  const archive = createWebsiteArchive(html);
  if (archive.bytes.length !== manifest.bytes || archive.files !== manifest.files) {
    throw new Error("The project archive did not match the bundled version. Reload the updated preview.");
  }
  await verifyChecksum(archive.bytes, manifest.sha256);
  checkAborted(options.signal);
  return {
    url: URL.createObjectURL(new Blob([archive.bytes.buffer], { type: "application/zip" })),
    filename: manifest.filename,
    bytes: archive.bytes.length,
  };
}