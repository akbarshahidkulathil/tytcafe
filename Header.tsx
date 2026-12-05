import { useEffect, useState } from "react";
import { ArrowUpRight, Clock3, Download, MapPin, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import { InstagramIcon } from "./icons";
import { cafe } from "../data/menu";
import { cn } from "../utils/cn";
import { websiteDownloadsEnabled } from "../utils/downloads";

type HeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
  onSearch: () => void;
  isDownloadPage?: boolean;
};

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Delivery", href: "#delivery" },
  { label: "Instagram", href: "#instagram" },
  { label: "Visit us", href: "#visit" },
];

export default function Header({ cartCount, onOpenCart, onSearch, isDownloadPage = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-cocoa-950 text-cream-100">
        <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between gap-4 px-5 text-[9px] font-medium uppercase tracking-[0.1em] sm:px-8 sm:text-[10px] sm:tracking-[0.18em]">
          <p className="flex min-w-0 items-center gap-1.5">
            <Clock3 size={10} className="shrink-0 text-caramel-300" />
            <span className="truncate">{cafe.hours.short}</span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            {websiteDownloadsEnabled && (
              <a href="#download" aria-current={isDownloadPage ? "page" : undefined} className="inline-flex h-7 items-center gap-1.5 rounded-full border border-cream-50/25 px-2.5 text-[10px] font-semibold normal-case tracking-normal text-cream-50 transition-colors hover:bg-cream-50/10 lg:hidden">
                <Download size={12} />
                Download Website
              </a>
            )}
            <a
              href={cafe.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 transition-colors hover:text-caramel-300 md:flex"
            >
              <MapPin size={11} />
              Kondotty, Kerala
            </a>
            <a
              href={cafe.phoneHref}
              className="hidden items-center gap-1.5 transition-colors hover:text-caramel-300 sm:flex"
            >
              <Phone size={11} />
              {cafe.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-cocoa-900/10 bg-cream-50/95 shadow-[0_8px_30px_-20px_rgba(53,30,19,0.4)] backdrop-blur-xl"
            : "border-transparent bg-cream-50/85 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-5 px-5 sm:px-8">
          <a href="#top" className="shrink-0" aria-label="TYT Cafe home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[13px] font-medium text-cocoa-800 transition-colors hover:text-cocoa-950"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-terracotta-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            {websiteDownloadsEnabled && (
              <a href="#download" aria-current={isDownloadPage ? "page" : undefined} className="inline-flex items-center gap-1.5 rounded-full border border-cocoa-900/20 bg-cream-100 px-3.5 py-2.5 text-[11px] font-semibold text-cocoa-900 transition-colors hover:border-cocoa-900/40 hover:bg-cream-200">
                <Download size={13} />
                Download Website
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={cafe.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`Follow TYT Cafe on Instagram at ${cafe.instagramHandle}`}
              className="hidden h-10 w-10 items-center justify-center rounded-full text-cocoa-800 transition-colors hover:bg-cocoa-900/7 hover:text-cocoa-950 md:flex"
            >
              <InstagramIcon size={18} />
            </a>

            <button
              type="button"
              onClick={onSearch}
              aria-label="Jump to menu search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa-800 transition-colors hover:bg-cocoa-900/7 hover:text-cocoa-950"
            >
              <Search size={18} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-cocoa-950 pl-4 pr-1.5 text-cream-50 transition-all hover:bg-cocoa-800 sm:pr-2"
              aria-label={`Open your tray, ${cartCount} items`}
            >
              <ShoppingBag size={16} strokeWidth={1.9} />
              <span className="hidden text-[12px] font-semibold tracking-wide sm:block">Your tray</span>
              <span
                className={cn(
                  "flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-bold tabular-nums transition-colors",
                  cartCount > 0 ? "bg-terracotta-500 text-white" : "bg-cream-50/12 text-cream-100"
                )}
              >
                {cartCount}
              </span>
            </button>

            <a
              href="#menu"
              className="ml-1 hidden items-center gap-1.5 rounded-full border border-cocoa-900/20 px-4 py-2.5 text-[12px] font-semibold text-cocoa-900 transition-all hover:bg-cream-200 xl:inline-flex"
            >
              Order now
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              className="ml-0.5 flex h-10 w-10 items-center justify-center rounded-full text-cocoa-900 transition-colors hover:bg-cocoa-900/7 lg:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-fade border-b border-cocoa-900/10 bg-cream-100 shadow-xl lg:hidden">
          <nav className="mx-auto max-w-[1320px] px-5 py-5 sm:px-8" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-cocoa-900/10 py-4 last:border-none"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-sans text-[10px] font-medium tracking-[0.16em] text-cocoa-500">
                    0{index + 1}
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-cocoa-900">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-terracotta-500" />
              </a>
            ))}
            {websiteDownloadsEnabled && (
              <a href="#download" onClick={() => setMobileOpen(false)} aria-current={isDownloadPage ? "page" : undefined} className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-cocoa-900/20 bg-cream-200 text-xs font-semibold text-cocoa-950">
                <Download size={15} />
                Download Website
              </a>
            )}
            <a
              href={cafe.phoneHref}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-cocoa-950 px-5 py-3.5 text-sm font-semibold text-cream-50"
            >
              <Phone size={15} />
              Call to order · {cafe.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
