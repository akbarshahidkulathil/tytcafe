import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Clock3, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import Logo, { LogoMark } from "./Logo";
import { InstagramIcon } from "./icons";
import { cafe } from "../data/menu";
import { websiteDownloadsEnabled } from "../utils/downloads";

const exploreLinks = [
  { label: "The full menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Delivery", href: "#delivery" },
  { label: "Instagram feed", href: "#instagram" },
  { label: "Visit us", href: "#visit" },
  { label: "Google Maps", href: cafe.mapsUrl },
  ...(websiteDownloadsEnabled ? [{ label: "Download Website", href: "#download" }] : []),
];

const cravingLinks = [
  { label: "Tea & coffee", href: "#menu" },
  { label: "Bubble tea", href: "#menu" },
  { label: "Shakes & smoothies", href: "#menu" },
  { label: "Momos & burgers", href: "#menu" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-cocoa-950 text-cream-100 grain">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-28 top-0 h-[350px] w-[350px] rounded-full border border-cream-50/[0.06]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full border border-cream-50/[0.05]" />
        <LogoMark className="pointer-events-none absolute -bottom-10 left-[6%] h-48 w-auto select-none text-cream-50/[0.035] sm:h-72" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:pb-7">
        <div className="grid gap-10 border-b border-cream-50/12 pb-10 lg:grid-cols-[1.15fr_0.6fr_0.7fr_1.1fr] lg:gap-8">
          <div className="max-w-[290px]">
            <Logo light />
            <p className="mt-4 text-[12.5px] leading-relaxed text-cream-200/60">
              A little taste of happy, right around the corner. Slow sips, proper bites and the warmest welcomes.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={cafe.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="TYT Cafe on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-50/20 text-cream-100 transition-all hover:border-cream-50 hover:bg-cream-50 hover:text-cocoa-950"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href={cafe.phoneHref}
                aria-label="Call TYT Cafe"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-50/20 text-cream-100 transition-all hover:border-cream-50 hover:bg-cream-50 hover:text-cocoa-950"
              >
                <Phone size={15} />
              </a>
              <a
                href={cafe.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Message TYT Cafe on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-50/20 text-cream-100 transition-all hover:border-cream-50 hover:bg-cream-50 hover:text-cocoa-950"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-caramel-300">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="text-[12px] text-cream-200/65 transition-colors hover:text-cream-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-caramel-300">Craving</h3>
            <ul className="mt-4 space-y-2.5">
              {cravingLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[12px] text-cream-200/65 transition-colors hover:text-cream-50">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.2em] text-caramel-300">Order & updates</h3>
            <a
              href={cafe.phoneHref}
              className="mt-4 block font-display text-[1.35rem] font-semibold tracking-[0.005em] text-cream-50 tabular-nums transition-colors hover:text-caramel-300"
            >
              {cafe.phoneDisplay}
            </a>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-cream-200/40">
              Delivery · Takeaway · Dine in
            </p>

            <div className="mt-3 space-y-1.5 border-t border-cream-50/10 pt-3">
              <a
                href={cafe.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-1.5 text-[10px] leading-relaxed text-cream-200/55 transition-colors hover:text-cream-50"
              >
                <MapPin size={11} className="mt-0.5 shrink-0 text-caramel-300" />
                <span>
                  {cafe.address.line2}, {cafe.address.line3}
                </span>
              </a>
              <p className="flex items-center gap-1.5 text-[10px] text-cream-200/55">
                <Clock3 size={11} className="shrink-0 text-caramel-300" />
                {cafe.hours.short}
              </p>
            </div>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-sage-400/30 bg-sage-400/10 px-3.5 py-3 text-[11px] text-cream-100">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-400 text-cocoa-950">
                  <Check size={12} strokeWidth={3} />
                </span>
                You&apos;re in. Good things coming your way.
              </div>
            ) : (
              <form
                className="mt-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.trim()) return;
                  setSubscribed(true);
                  setEmail("");
                }}
              >
                <label htmlFor="footer-email" className="text-[10px] leading-relaxed text-cream-200/50">
                  Little treats in your inbox. No spam, promise.
                </label>
                <div className="mt-2 flex overflow-hidden rounded-full border border-cream-50/20 bg-cream-50/[0.05] p-1 transition-colors focus-within:border-cream-50/50">
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email"
                    className="min-w-0 flex-1 bg-transparent px-3 text-[11px] text-cream-50 outline-none placeholder:text-cream-200/35"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe for cafe updates"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-50 text-cocoa-950 transition-colors hover:bg-caramel-300"
                  >
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 sm:flex-row sm:items-center">
          <p className="text-[10px] text-cream-200/35">
            © {new Date().getFullYear()} TYT Cafe. All good moods reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.13em] text-cream-200/35">
              <Sparkles size={11} className="text-caramel-300/60" /> Made with care
            </span>
            <a
              href="#top"
              className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.13em] text-cream-200/50 transition-colors hover:text-cream-50"
            >
              Back to top <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
