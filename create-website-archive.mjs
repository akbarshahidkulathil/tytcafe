import { readFileSync, writeFileSync } from "node:fs";
import { createWebsiteArchive } from "../src/utils/websiteArchive.mjs";

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Usage: node scripts/create-website-archive.mjs INPUT.html OUTPUT.zip");
const inputBytes = new Uint8Array(readFileSync(input));
const archive = createWebsiteArchive(inputBytes);
writeFileSync(output, archive.bytes);
console.log(JSON.stringify({ bytes: archive.bytes.length, files: archive.files }));