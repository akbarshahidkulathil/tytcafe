import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { ArrowUpRight, Bike, Check, Leaf, MessageCircle, Phone, Sparkles } from "lucide-react";
import { cafe } from "../data/menu";

const notes = ["Freshly packed", "Delivered across town", "A call away, seven days"];

export default function Delivery() {
  const [qrCode, setQrCode] = useState("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(cafe.phoneHref, {
      width: 300,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#351e13", light: "#f7efe3" },
    })
      .then((url) => {
        if (active) setQrCode(url);
      })
      .catch(() => {
        if (active) setQrCode("");
      });
    return () => {
      active = false;
    };
  }, []);

  const whatsappHref = cafe.whatsappUrl;

  return (
    <section id="delivery" className="relative bg-cream-50 pb-16 pt-4 sm:pb-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-cocoa-950 px-6 py-9 text-cream-50 grain sm:rounded-[36px] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -right-24 -top-28 h-[340px] w-[340px] rounded-full border border-cream-50/[0.08]" />
            <div className="absolute -bottom-32 right-24 h-[300px] w-[300px] rounded-full bg-terracotta-600/12 blur-2xl" />
            <Leaf className="absolute -bottom-7 left-[44%] hidden h-40 w-40 rotate-12 text-cream-50/[0.045] lg:block" strokeWidth={0.7} />
          </div>

          <div className="relative grid items-center gap-9 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div className="max-w-[620px]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream-50/18 bg-cream-50/[0.06] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-caramel-300">
                <Bike size={12} />
                TYT to you
              </div>
              <h2 className="font-display text-[2.25rem] font-semibold leading-[0.96] tracking-[-0.045em] text-cream-50 sm:text-[3.2rem]">
                Can&apos;t stay? We&apos;ll bring
                <br className="hidden sm:block" /> the good{" "}
                <span className="font-hand text-[1.12em] font-medium italic text-caramel-300">mood.</span>
              </h2>
              <p className="mt-5 max-w-[460px] text-[13px] leading-relaxed text-cream-200/65 sm:text-sm">
                A long day, a lazy evening, or a table full of people — whatever the occasion, your TYT favourites
                can be on their way. One call is all it takes.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={cafe.phoneHref}
                  className="group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-cream-50 px-5 text-[12px] font-semibold text-cocoa-950 transition-colors hover:bg-cream-200"
                >
                  <Phone size={15} />
                  Call to order
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full border border-cream-50/25 px-5 text-[12px] font-semibold text-cream-50 transition-colors hover:border-cream-50/60 hover:bg-cream-50/[0.06]"
                >
                  <MessageCircle size={15} />
                  Message on WhatsApp
                </a>
              </div>

              <a
                href={cafe.phoneHref}
                className="mt-7 inline-flex items-center gap-3 text-cream-50 transition-opacity hover:opacity-80"
              >
                <span className="font-display text-[1.5rem] font-semibold tracking-[0.01em] tabular-nums sm:text-[1.8rem]">
                  {cafe.phoneDisplay}
                </span>
                <span className="rounded-full bg-terracotta-500 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white">
                  Call us
                </span>
              </a>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-cream-50/12 pt-5">
                {notes.map((note) => (
                  <span key={note} className="flex items-center gap-1.5 text-[10px] font-medium text-cream-200/60">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sage-400/20 text-sage-400">
                      <Check size={9} strokeWidth={3} />
                    </span>
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[270px] lg:mr-1">
              <div className="absolute -inset-3 rotate-3 rounded-[28px] border border-cream-50/15 bg-cream-50/[0.055]" aria-hidden="true" />
              <div className="relative rounded-[24px] bg-cream-100 p-4 text-cocoa-950 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-cocoa-600">Scan to call</p>
                  <Sparkles size={14} className="text-terracotta-500" />
                </div>
                <div className="mt-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-cream-50 p-2">
                  {qrCode ? (
                    <img src={qrCode} alt={`QR code to call TYT Cafe at ${cafe.phoneDisplay}`} className="h-full w-full" />
                  ) : (
                    <div className="dot-grid h-full w-full rounded-lg opacity-60" aria-label="QR code loading" />
                  )}
                </div>
                <div className="mt-3.5 text-center">
                  <p className="font-display text-[13px] font-semibold leading-tight">One scan. One craving sorted.</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-cocoa-500">{cafe.phoneDisplay}</p>
                </div>
              </div>
              <span className="absolute -right-2 -top-4 flex h-12 w-12 rotate-6 items-center justify-center rounded-full border border-terracotta-600/20 bg-terracotta-500 text-center font-hand text-[12px] font-semibold leading-[0.95] text-cream-50 shadow-soft">
                order
                <br />
                in
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
