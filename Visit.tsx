import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bike,
  Check,
  Clock3,
  Coffee,
  Copy,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Utensils,
  Users,
} from "lucide-react";
import { cafe } from "../data/menu";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const serviceIcons = [Utensils, ShoppingBag, Bike, Users];

function getIstNow() {
  return new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60_000);
}

function getOpenState(date: Date) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  const { openMinutes, closeMinutes } = cafe.hours;
  // The cafe closes after midnight, so opening hours wrap around midnight.
  return closeMinutes < openMinutes
    ? minutes >= openMinutes || minutes < closeMinutes
    : minutes >= openMinutes && minutes < closeMinutes;
}

// After midnight we're still in the previous evening's service.
function getServiceDay(date: Date) {
  const closesAfterMidnight = cafe.hours.closeMinutes < cafe.hours.openMinutes;
  if (closesAfterMidnight && date.getHours() < 2) return (date.getDay() + 6) % 7;
  return date.getDay();
}

export default function Visit() {
  const [now, setNow] = useState(getIstNow);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(getIstNow()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const openNow = getOpenState(now);
  const today = getServiceDay(now);
  const closingLabel = openNow ? "Open now · closes 2 am" : "Opens at 4 pm";

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(cafe.address.full);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="visit" className="relative overflow-hidden bg-cream-100 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cocoa-900/10" aria-hidden="true" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[660px]">
            <div className="mb-3.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span className="h-px w-7 bg-terracotta-500/60" />
              Come find us
            </div>
            <h2 className="font-display text-[2.4rem] font-semibold leading-[0.95] tracking-[-0.045em] text-cocoa-950 sm:text-[3.4rem]">
              Right around the corner
              <br className="hidden sm:block" /> in{" "}
              <span className="font-hand text-[1.08em] font-medium italic text-terracotta-500">Kondotty.</span>
            </h2>
          </div>
          <p className="max-w-[300px] text-[13px] leading-relaxed text-cocoa-600 sm:pb-1 sm:text-right">
            On the Calicut Airport Road. Dine in, take away or get it delivered — whatever suits your day.
          </p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
          {/* Map and address */}
          <div className="relative flex min-h-[430px] flex-col overflow-hidden rounded-[26px] border border-cocoa-900/12 bg-cream-50 sm:min-h-[500px]">
            <div className="relative h-[280px] shrink-0 overflow-hidden bg-[#e8ddcc] sm:h-auto sm:min-h-[240px] sm:flex-1">
              {mapLoaded ? (
                <iframe
                  title="TYT Cafe on Google Maps"
                  src={cafe.mapEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <>
                  <div className="dot-grid absolute inset-0 opacity-50" aria-hidden="true" />
                  <svg
                    viewBox="0 0 700 420"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <path d="M-30 330 C140 265 215 300 330 205 C425 127 515 150 760 55" stroke="#f7efe3" strokeWidth="58" fill="none" />
                    <path d="M-30 330 C140 265 215 300 330 205 C425 127 515 150 760 55" stroke="#d4bca0" strokeWidth="2" strokeDasharray="12 12" fill="none" />
                    <path d="M185 -20 C220 110 300 210 265 440" stroke="#f7efe3" strokeWidth="32" fill="none" />
                    <path d="M560 -20 C500 110 540 225 610 440" stroke="#f7efe3" strokeWidth="26" fill="none" />
                    <path d="M-20 115 C130 140 250 100 410 -10" stroke="#f7efe3" strokeWidth="16" fill="none" />
                    <path d="M120 440 C190 355 360 340 460 440" stroke="#f7efe3" strokeWidth="20" fill="none" />
                    <path d="M430 440 C470 330 610 295 730 320" stroke="#f7efe3" strokeWidth="14" fill="none" />
                    <circle cx="97" cy="260" r="28" fill="#cfae84" opacity="0.4" />
                    <circle cx="585" cy="105" r="48" fill="#a9b48a" opacity="0.35" />
                    <circle cx="478" cy="362" r="32" fill="#a9b48a" opacity="0.3" />
                    <text x="52" y="305" fill="#a17c62" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">KOTTAPPURAM</text>
                    <text x="510" y="90" fill="#8a8f66" fontSize="10" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">KONDOTTY</text>
                    <text x="330" y="160" fill="#a17c62" fontSize="9" fontFamily="DM Sans, sans-serif" letterSpacing="1.2" transform="rotate(-24 330 160)">CALICUT AIRPORT RD</text>
                  </svg>

                  <div className="absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative flex flex-col items-center">
                      <div className="animate-floaty flex h-14 w-14 items-center justify-center rounded-full bg-terracotta-500 text-cream-50 shadow-[0_18px_30px_-12px_rgba(53,30,19,0.6)] ring-[6px] ring-cream-50/70">
                        <Coffee size={23} strokeWidth={1.9} />
                      </div>
                      <span className="mt-2 rounded-full bg-cocoa-950 px-3.5 py-1.5 whitespace-nowrap font-display text-[11px] font-semibold text-cream-50 shadow-soft">
                        TYT Cafe
                      </span>
                      <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.13em] text-cocoa-700">
                        You&apos;re nearly here
                      </span>
                    </div>
                  </div>

                  <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cocoa-900/12 bg-cream-50/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-cocoa-700 backdrop-blur-sm">
                      Kottappuram · Kerala
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${
                        openNow ? "bg-sage-500 text-cream-50" : "bg-cocoa-950 text-cream-50"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${openNow ? "bg-cream-50" : "bg-terracotta-400"}`} />
                      {openNow ? "Open now" : "Closed now"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="absolute bottom-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-cocoa-900/10 bg-cream-50/95 px-4 py-2.5 text-[10px] font-semibold text-cocoa-900 shadow-soft backdrop-blur-sm transition-colors hover:bg-cream-50"
                  >
                    <Navigation size={12} />
                    Load interactive map
                  </button>
                </>
              )}
            </div>

            <div className="relative bg-cream-50 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-600">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-cocoa-500">Find the cafe</p>
                    <address className="mt-1 not-italic font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-cocoa-950">
                      {cafe.address.line1}
                      <br />
                      {cafe.address.line2}, {cafe.address.line3}
                    </address>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-cocoa-900/15 px-3 py-2 text-[10px] font-semibold text-cocoa-700 transition-colors hover:border-cocoa-900/35 hover:bg-cream-100"
                >
                  {copied ? <Check size={12} className="text-sage-500" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy address"}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={cafe.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cocoa-950 text-[11px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-800"
                >
                  <MapPin size={14} />
                  View on Google Maps
                  <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={cafe.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-cocoa-900/18 text-[11px] font-semibold text-cocoa-800 transition-colors hover:border-cocoa-900/40 hover:bg-cream-100"
                >
                  <Navigation size={13} />
                  Get directions
                  <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Timings and services */}
          <div className="flex flex-col gap-4">
            <div className="relative flex-1 overflow-hidden rounded-[26px] border border-cocoa-900/12 bg-cream-50 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa-950 text-cream-50">
                    <Clock3 size={17} strokeWidth={1.9} />
                  </span>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-cocoa-500">Opening hours</p>
                    <h3 className="mt-0.5 font-display text-[19px] font-semibold tracking-[-0.025em] text-cocoa-950">
                      Open daily, late into the night
                    </h3>
                  </div>
                </div>
                <span
                  className={`mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.1em] ${
                    openNow ? "bg-sage-400/20 text-sage-500" : "bg-terracotta-500/12 text-terracotta-600"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${openNow ? "bg-sage-500" : "bg-terracotta-500"}`} />
                  {openNow ? "Open now" : "Closed now"}
                </span>
              </div>

              <p className="mt-2 text-[10px] font-medium text-cocoa-500">{closingLabel}</p>

              <div className="mt-3 divide-y divide-cocoa-900/8 border-y border-cocoa-900/8">
                {dayNames.map((day, index) => {
                  const isToday = index === today;
                  return (
                    <div
                      key={day}
                      className={`flex items-center justify-between gap-3 px-2 py-[7px] ${
                        isToday ? "rounded-md bg-terracotta-500/[0.07]" : ""
                      }`}
                    >
                      <span
                        className={`flex items-center gap-2 text-[11px] ${
                          isToday ? "font-semibold text-cocoa-950" : "text-cocoa-600"
                        }`}
                      >
                        {day}
                        {isToday && (
                          <span className="rounded-full bg-terracotta-500 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.08em] text-white">
                            Today
                          </span>
                        )}
                      </span>
                      <span className={`text-[11px] tabular-nums ${isToday ? "font-semibold text-cocoa-900" : "text-cocoa-500"}`}>
                        {cafe.hours.open} — {cafe.hours.close}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-cocoa-500">
                <Coffee size={11} className="mt-0.5 shrink-0 text-caramel-500" />
                {cafe.hours.note}
              </p>
            </div>

            <div className="rounded-[26px] border border-cocoa-900/12 bg-cream-50 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/12 text-terracotta-600">
                    <Utensils size={17} />
                  </span>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-cocoa-500">What we offer</p>
                    <h3 className="mt-0.5 font-display text-[19px] font-semibold tracking-[-0.025em] text-cocoa-950">
                      Your way, always
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {cafe.services.map((service, index) => {
                  const Icon = serviceIcons[index] ?? Coffee;
                  return (
                    <div
                      key={service.title}
                      className="flex items-center gap-2.5 rounded-xl border border-cocoa-900/9 bg-cream-100/60 px-3 py-2.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-50 text-cocoa-700">
                        <Icon size={13} strokeWidth={1.9} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold leading-tight text-cocoa-900">{service.title}</p>
                        <p className="mt-0.5 text-[8.5px] leading-tight text-cocoa-500">{service.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-xl bg-cocoa-950 px-3 py-3 text-cream-50">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-50/10">
                  <Phone size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[8px] uppercase tracking-[0.13em] text-cream-200/50">Questions? Call us</p>
                  <a
                    href={cafe.phoneHref}
                    className="block truncate font-display text-[15px] font-semibold leading-tight text-cream-50 transition-colors hover:text-caramel-300"
                  >
                    {cafe.phoneDisplay}
                  </a>
                </div>
                <a
                  href={cafe.phoneHref}
                  aria-label={`Call TYT Cafe at ${cafe.phoneDisplay}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-50 text-cocoa-950 transition-colors hover:bg-caramel-300"
                >
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
