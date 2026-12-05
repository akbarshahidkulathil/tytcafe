import { ArrowDownRight, ArrowRight, ArrowUpRight, Bike, BookOpen, Coffee, Leaf, MapPin, Phone, Sparkles } from "lucide-react";
import { InstagramIcon } from "./icons";
import { cafe } from "../data/menu";
import { asset } from "../utils/asset";

function RotationStamp() {
  return (
    <div className="absolute -left-4 top-4 z-20 h-24 w-24 sm:-left-7 sm:h-28 sm:w-28">
      <div className="absolute inset-0 animate-spin-slow">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <defs>
            <path id="stampPath" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
          </defs>
          <circle cx="60" cy="60" r="58" fill="#f7efe3" />
          <circle cx="60" cy="60" r="56" fill="none" stroke="#432719" strokeWidth="1" strokeDasharray="2 4" />
          <text fill="#432719" fontSize="9" fontWeight="600" letterSpacing="2.3">
            <textPath href="#stampPath" startOffset="2%">
              FRESHLY MADE · TYT CAFE ·
            </textPath>
          </text>
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta-500 text-cream-50">
          <Leaf size={20} strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream-50 grain">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 top-10 h-[440px] w-[440px] rounded-full border border-cocoa-900/10" />
        <div className="absolute -right-20 top-24 h-[330px] w-[330px] rounded-full border border-cocoa-900/10" />
        <div className="absolute left-[4%] top-[22%] h-40 w-40 rounded-full bg-caramel-300/20 blur-3xl" />
        <Sparkle className="absolute left-[46%] top-[12%] hidden h-6 w-6 rotate-12 text-terracotta-400/60 md:block" />
        <Sparkle className="absolute bottom-[22%] left-[3%] h-5 w-5 text-caramel-400/50" />
        <Sparkle className="absolute right-[3%] top-[42%] h-4 w-4 text-terracotta-400/60" />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-20 lg:pt-16">
        <div className="relative z-10 max-w-[620px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cocoa-900/15 bg-cream-100/80 py-1.5 pl-2 pr-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-cocoa-800">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-500 text-cream-50">
              <Coffee size={10} strokeWidth={2.4} />
            </span>
            Your neighbourhood cafe
            <span className="ml-0.5 text-terracotta-500">✦</span>
          </div>

          <h1 className="font-display text-[3.5rem] font-semibold leading-[0.9] tracking-[-0.055em] text-cocoa-950 sm:text-[4.7rem] lg:text-[5.25rem] xl:text-[5.9rem]">
            A little taste
            <br />
            of{" "}
            <span className="relative inline-block">
              <span className="relative z-10 font-hand text-[1.08em] font-semibold italic text-terracotta-500">
                happy
              </span>
              <svg
                viewBox="0 0 220 18"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 z-0 h-3.5 w-full text-caramel-400 sm:-bottom-2 sm:h-4"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 13C46 5 130 3 217 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-terracotta-500">.</span>
          </h1>

          <p className="mt-7 max-w-[420px] text-[15px] leading-relaxed text-cocoa-700 sm:text-base">
            Slow-brewed tea, creamy bubble sips, crispy little bites and everything in between. Pull up a chair,
            or let us bring the good mood to you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-cocoa-950 pl-6 pr-2 text-[13px] font-semibold text-cream-50 transition-all duration-300 hover:bg-cocoa-800 hover:shadow-soft"
            >
              Explore the menu
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50 text-cocoa-950 transition-transform duration-300 group-hover:rotate-45">
                <ArrowDownRight size={17} strokeWidth={2.2} />
              </span>
            </a>
            <a
              href="#delivery"
              className="group inline-flex h-[52px] items-center gap-2.5 rounded-full border border-cocoa-900/20 px-5 text-[13px] font-semibold text-cocoa-900 transition-colors hover:border-cocoa-900/45 hover:bg-cream-100"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-600">
                <Bike size={15} strokeWidth={2} />
              </span>
              Order for delivery
              <ArrowRight size={14} className="ml-0.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.1em] text-cocoa-600">
            <span className="flex items-center gap-1.5">
              <Leaf size={13} className="text-sage-500" /> Made fresh, to order
            </span>
            <span className="h-3 w-px bg-cocoa-900/20" />
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} className="text-caramel-500" /> Oodles of options
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[510px] lg:max-w-none lg:pl-6">
          <div
            className="absolute inset-x-6 bottom-4 top-10 rotate-[3deg] rounded-[220px_220px_34px_34px] bg-terracotta-500/90"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -right-2 -top-2 z-20 hidden h-20 w-20 items-center justify-center rounded-full border border-cocoa-900/20 bg-cream-100 text-center font-hand text-xl font-semibold leading-[0.95] text-cocoa-800 sm:flex">
            good
            <br />
            mood
            <span className="absolute bottom-2 right-3 text-terracotta-500">✦</span>
          </div>

          <div className="relative z-10 overflow-hidden rounded-[220px_220px_30px_30px] border-[7px] border-cream-100 bg-cream-200 shadow-card">
            <img
              src={asset("/images/hero-drinks.jpg")}
              alt="Iced coffee and caramel bubble tea on a warm cream cafe table"
              className="aspect-[4/5] w-full object-cover"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-950/40 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5">
              <div className="text-cream-50">
                <p className="font-hand text-lg font-medium leading-none text-caramel-300">made for slow sips</p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-cream-200">
                  Coffee · Bubble tea · Good company
                </p>
              </div>
              <a
                href="#menu"
                aria-label="Browse signature drinks"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-50 text-cocoa-950 transition-transform hover:rotate-45"
              >
                <ArrowDownRight size={17} />
              </a>
            </div>
          </div>

          <RotationStamp />

            <div className="absolute -bottom-5 left-2 z-30 flex items-center gap-2.5 rounded-2xl border border-cocoa-900/10 bg-cream-50 p-2 pr-3.5 shadow-soft sm:-left-6 sm:bottom-[106px] sm:gap-3 sm:p-2.5 sm:pr-4">
            <img
              src={asset("/images/hero-drinks.jpg")}
              alt=""
              className="h-12 w-12 rounded-xl object-cover"
              loading="lazy"
            />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-cocoa-500">Today&apos;s pick</p>
              <p className="mt-0.5 font-display text-sm font-semibold leading-none text-cocoa-950">Signature Tea</p>
              <p className="mt-1 text-[11px] font-semibold text-terracotta-600">Just ₹15</p>
            </div>
          </div>

        </div>
      </div>

      <div className="relative border-t border-cocoa-900/10 bg-cream-100/60">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="flex items-center gap-2 border-b border-cocoa-900/10 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-cocoa-500 sm:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
            Quick access
            <span className="ml-auto normal-case tracking-normal text-cocoa-500">{cafe.hours.short}</span>
          </p>
        </div>
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-x divide-cocoa-900/10 px-5 sm:px-8 md:grid-cols-4 md:divide-y-0">
          {[
            {
              icon: BookOpen,
              title: "Browse the menu",
              copy: "90+ favourites",
              href: "#menu",
              external: false,
            },
            {
              icon: Phone,
              title: "Call to order",
              copy: cafe.phoneDisplay,
              href: cafe.phoneHref,
              external: false,
            },
            {
              icon: MapPin,
              title: "Find the cafe",
              copy: "Kondotty · Airport Rd",
              href: cafe.mapsUrl,
              external: true,
            },
            {
              icon: InstagramIcon,
              title: "Follow along",
              copy: cafe.instagramHandle,
              href: cafe.instagram,
              external: true,
            },
          ].map((link) => (
            <a
              key={link.title}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="group flex min-w-0 items-center gap-2 px-1.5 py-4 transition-colors hover:bg-cream-50/70 sm:gap-3 sm:px-4 sm:py-5 md:px-6"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-50 text-cocoa-800 ring-1 ring-cocoa-900/12 transition-colors group-hover:bg-cocoa-950 group-hover:text-cream-50 group-hover:ring-cocoa-950 sm:h-9 sm:w-9">
                <link.icon size={15} strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[11px] font-semibold leading-[1.15] text-cocoa-950 sm:truncate sm:text-[12px]">
                  {link.title}
                </p>
                <p className="mt-0.5 text-[9px] leading-tight text-cocoa-600 sm:truncate sm:text-[10px]">{link.copy}</p>
              </div>
              <ArrowUpRight
                size={12}
                className="hidden shrink-0 text-cocoa-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta-600 xs:block sm:block"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
