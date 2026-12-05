import { ArrowUpRight, Download } from "lucide-react";
import { websiteDownloadsEnabled } from "../utils/downloads";

export default function WebsiteDownload() {
  if (!websiteDownloadsEnabled) return null;

  return (
    <aside aria-label="Website download shortcut" className="border-b border-cocoa-900/15 bg-cream-200">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <div className="min-w-0">
          <p className="font-display text-[13px] font-semibold leading-tight text-cocoa-950 sm:text-sm">
            Your website files are ready
          </p>
          <p className="mt-1 text-[10px] leading-snug text-cocoa-600 sm:text-xs">
            Download directly from this preview.
            <span className="hidden sm:inline"> Choose one HTML file or the full project ZIP.</span>
          </p>
        </div>
        <a
          href="#download"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-cocoa-950 px-4 text-[11px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa-950 sm:px-5 sm:text-xs"
        >
          <Download size={15} />
          Download Website
          <ArrowUpRight size={13} className="hidden sm:block" />
        </a>
      </div>
    </aside>
  );
}