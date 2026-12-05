export function createWebsiteArchive(htmlBytes: Uint8Array<ArrayBuffer>): {
  bytes: Uint8Array<ArrayBuffer>;
  files: number;
};