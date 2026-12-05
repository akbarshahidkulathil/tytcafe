import { ArrowUpRight, Check, Heart, Leaf, Sparkles } from "lucide-react";
import { asset } from "../utils/asset";

const promises = [
  "Everything made fresh, to order",
  "A menu with something for every mood",
  "A proper welcome, every single visit",
];

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream-50 py-16 sm:py-24">
      <div className="absolute right-0 top-24 hidden h-px w-[28%] bg-cocoa-900/10 lg:block" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -bottom-5 -right-4 h-[88%] w-[88%] rounded-[32px] border border-caramel-500/35" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[28px] bg-cream-200 shadow-card">
            <img
              src={asset("/images/cafe-interior.jpg")}
              alt="The warm, wood-lined interior of a welcoming cafe"
              loading="lazy"
              className="aspect-[4/4.2] w-full object-cover sm:aspect-[4/3.4] lg:aspect-[4/4.4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/45 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div className="rounded-2xl border border-white/15 bg-cocoa-950/40 px-4 py-3 backdrop-blur-md">
                <p className="font-hand text-xl font-medium leading-none text-cream-50">stay a while,</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-cream-200/80">the tea is warm</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50 text-terracotta-500 shadow-sm">
                <Heart size={18} fill="currentColor" strokeWidth={0} />
              </span>
            </div>
          </div>

          <div className="absolute -right-2 -top-5 flex items-center gap-2 rounded-full border border-cocoa-900/10 bg-cream-100 px-3.5 py-2 shadow-soft sm:-right-4">
            <Sparkles size={13} className="text-terracotta-500" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-cocoa-800">
              Made with good moods
            </span>
          </div>

          <div className="absolute -left-4 bottom-24 hidden h-20 w-20 rotate-[-8deg] flex-col items-center justify-center rounded-full border border-cocoa-900/15 bg-cream-50 text-center shadow-soft sm:flex">
            <Leaf size={18} className="text-sage-500" />
            <span className="mt-1 font-hand text-[15px] font-semibold leading-none text-cocoa-800">fresh &</span>
            <span className="font-hand text-[15px] font-semibold leading-none text-cocoa-800">friendly</span>
          </div>
        </div>

        <div className="order-1 max-w-[590px] lg:order-2">
          <div className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            <span className="h-px w-7 bg-terracotta-500/60" />
            Our little story
          </div>
          <h2 className="font-display text-[2.35rem] font-semibold leading-[0.97] tracking-[-0.048em] text-cocoa-950 sm:text-[3.2rem] lg:text-[3.65rem]">
            Some places are just places.
            <br />
            We&apos;d like to be your{" "}
            <span className="font-hand text-[1.08em] font-medium italic text-terracotta-500">corner.</span>
          </h2>

          <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-cocoa-700 sm:text-[15px]">
            <p>
              TYT Cafe is the kind of spot you drop into for one chai and stay for a plate of momos, a shared
              milkshake and a proper catch-up. No occasion needed.
            </p>
            <p>
              Our menu is a happy mix of the familiar and the a-little-bit-special — slow-brewed tea, creamy bubble
              sips, hand-rolled momos, properly stacked burgers and plenty of reasons to come back.
            </p>
          </div>

          <ul className="mt-7 space-y-3">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3 text-[13px] font-medium text-cocoa-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-400/20 text-sage-500">
                  <Check size={13} strokeWidth={2.6} />
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-3 divide-x divide-cocoa-900/15 border-y border-cocoa-900/15 py-5">
            {[
              { value: "90+", label: "Menu favourites" },
              { value: "17", label: "Ways to graze" },
              { value: "7", label: "Days of good mood" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 first:pl-0">
                <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-cocoa-950 sm:text-[1.9rem]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-cocoa-500 sm:text-[10px]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-cocoa-950 px-5 py-3 text-xs font-semibold text-cream-50 transition-all hover:bg-cocoa-800"
            >
              Find your new usual
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <span className="font-hand text-2xl font-semibold text-terracotta-500/90">with love, TYT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
