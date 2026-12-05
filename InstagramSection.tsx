import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { InstagramIcon } from "./icons";
import { cafe } from "../data/menu";
import { asset } from "../utils/asset";

const posts = [
  {
    image: asset("/images/hero-drinks.jpg"),
    alt: "Iced coffee and Classic Bubble Tea with tapioca pearls",
    caption: "The one and only Classic.",
    likes: "248",
    position: "center 58%",
  },
  {
    image: asset("/images/momos-brand.jpg"),
    alt: "A platter of steamed momos with house chutney",
    caption: "Made for sharing. Or not.",
    likes: "312",
    position: "center",
  },
  {
    image: asset("/images/fries.jpg"),
    alt: "Golden loaded fries with cheese and herbs",
    caption: "Golden hour, golden fries.",
    likes: "196",
    position: "center",
  },
  {
    image: asset("/images/burger.jpg"),
    alt: "A properly stacked crispy chicken burger",
    caption: "A proper stack.",
    likes: "274",
    position: "78% center",
  },
  {
    image: asset("/images/mojito.jpg"),
    alt: "A fresh mint and lime mojito",
    caption: "Minty fresh, always.",
    likes: "158",
    position: "center",
  },
  {
    image: asset("/images/chai.jpg"),
    alt: "Masala chai served in a warm cafe",
    caption: "Your daily ritual, brewed slow.",
    likes: "221",
    position: "center",
  },
];

export default function InstagramSection() {
  return (
    <section id="instagram" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-b border-cocoa-900/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-500/10">
                <InstagramIcon size={11} strokeWidth={2} />
              </span>
              From the feed
            </div>
            <h2 className="font-display text-[2.1rem] font-semibold leading-[0.96] tracking-[-0.045em] text-cocoa-950 sm:text-[2.9rem]">
              A little more TYT,
              <br className="hidden sm:block" /> in your{" "}
              <span className="font-hand text-[1.12em] font-medium italic text-terracotta-500">feed.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href={cafe.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex w-fit items-center gap-3 rounded-full border border-cocoa-900/15 bg-cream-100/80 py-1.5 pl-2 pr-2.5 transition-colors hover:border-cocoa-900/35 hover:bg-cream-100"
              aria-label={`Follow TYT Cafe on Instagram at ${cafe.instagramHandle}`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cocoa-950 text-cream-50">
                <InstagramIcon size={15} />
              </span>
              <span className="min-w-0">
                <span className="block text-[8px] font-semibold uppercase tracking-[0.14em] text-cocoa-500">
                  Follow along
                </span>
                <span className="block text-[12px] font-semibold leading-tight text-cocoa-950">
                  {cafe.instagramHandle}
                </span>
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cocoa-900/15 text-cocoa-700 transition-all group-hover:border-cocoa-900 group-hover:bg-cocoa-950 group-hover:text-cream-50">
                <ArrowUpRight size={13} />
              </span>
            </a>
            <p className="hidden max-w-[250px] text-[11px] leading-relaxed text-cocoa-500 sm:text-right">
              New sips, small moments and all the good food in between.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {posts.map((post, index) => (
            <a
              key={post.image}
              href={cafe.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`${post.caption} — view TYT Cafe on Instagram`}
              className={`group relative overflow-hidden rounded-[18px] bg-cream-200 sm:rounded-[20px] ${
                index === 0 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                style={{ objectPosition: post.position }}
                className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-950/85 via-cocoa-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] font-medium leading-snug text-cream-50">{post.caption}</p>
                <p className="mt-1.5 flex items-center gap-1 text-[9px] text-cream-200/80">
                  <Heart size={9} fill="currentColor" strokeWidth={0} />
                  {post.likes}
                </p>
              </div>
              <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-cocoa-950/35 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon size={11} strokeWidth={2} />
              </span>
              {index === 0 && (
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-cream-50/95 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-cocoa-900 sm:hidden">
                  <Sparkles size={8} /> Latest
                </span>
              )}
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-cocoa-900/10 bg-cream-100/70 px-4 py-3.5 sm:flex-row">
          <p className="text-center text-[11px] text-cocoa-600 sm:text-left">
            Tag us in your TYT moments — we love seeing your usual.
          </p>
          <a
            href={cafe.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold text-cocoa-950 transition-colors hover:text-terracotta-600"
          >
            <InstagramIcon size={13} />
            Visit {cafe.instagramHandle} on Instagram
            <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
