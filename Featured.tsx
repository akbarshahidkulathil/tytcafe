import { ArrowRight, Star } from "lucide-react";
import { findItem, type MenuItem } from "../data/menu";
import AddControl from "./AddControl";
import { asset } from "../utils/asset";

type FeaturedProps = {
  getQty: (id: string) => number;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
  onBrowse: () => void;
};

const picks = [
  {
    itemId: "boba-classic",
    image: asset("/images/hero-drinks.jpg"),
    alt: "Creamy iced bubble tea with tapioca pearls",
    eyebrow: "Bubble tea",
    title: "Classic Bubble Tea",
    note: "Slow-steeped tea, creamy milk and chewy pearls. The one that started the obsession.",
    imagePosition: "center 58%",
  },
  {
    itemId: "loaded-tyt",
    image: asset("/images/fries.jpg"),
    alt: "TYT special loaded fries with cheese and herbs",
    eyebrow: "Small bites",
    title: "TYT Special Loaded Fries",
    note: "Our signature pile — golden fries, melty cheese, a little heat and plenty of crunch.",
    imagePosition: "center",
  },
  {
    itemId: "momo-platter",
    image: asset("/images/momos-brand.jpg"),
    alt: "Steamed momos on a terracotta plate with red chutney",
    eyebrow: "Made for sharing",
    title: "Momo Platter",
    note: "Hand-pleated momos, steamed just right and served with our fiery house chutney.",
    imagePosition: "center",
  },
  {
    itemId: "burger-crispy",
    image: asset("/images/burger.jpg"),
    alt: "Crispy chicken burger with fresh lettuce and sauce",
    eyebrow: "Big bites",
    title: "Crispy Chicken Burger",
    note: "Crisp-edged, properly stacked and squishable. A proper all-day kind of burger.",
    imagePosition: "78% center",
  },
];

export default function Featured({ getQty, onAdd, onRemove, onBrowse }: FeaturedProps) {
  return (
    <section className="relative overflow-hidden bg-cream-50 pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-end">
          <div className="max-w-[590px]">
            <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-500/10">
                <Star size={11} fill="currentColor" strokeWidth={0} />
              </span>
              Crowd favourites
            </div>
            <h2 className="font-display text-[2.2rem] font-semibold leading-[0.95] tracking-[-0.045em] text-cocoa-950 sm:text-[3rem] lg:text-[3.4rem]">
              The ones you keep
              <br className="hidden sm:block" /> coming back for.
            </h2>
          </div>
          <button
            type="button"
            onClick={onBrowse}
            className="group inline-flex w-fit items-center gap-2 border-b border-cocoa-900/25 pb-1.5 text-[12px] font-semibold text-cocoa-900 transition-colors hover:border-cocoa-900"
          >
            Browse all 90 favourites
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((pick, index) => {
            const item = findItem(pick.itemId);
            if (!item) return null;
            return (
              <article key={pick.itemId} className="group flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-cream-200">
                  <img
                    src={pick.image}
                    alt={pick.alt}
                    loading="lazy"
                    style={{ objectPosition: pick.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5">
                    <span className="rounded-full border border-white/30 bg-cocoa-950/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-cream-50 backdrop-blur-md">
                      {pick.eyebrow}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-50/95 font-display text-[11px] font-bold text-cocoa-900">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cocoa-950/50 to-transparent" />
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-cream-50/95 px-3 py-1.5 font-display text-sm font-bold text-cocoa-950 shadow-sm">
                    ₹{item.price}
                  </span>
                </div>

                <div className="flex flex-1 items-start justify-between gap-2 pt-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-semibold leading-tight tracking-[-0.015em] text-cocoa-950">
                      {pick.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-cocoa-600">{pick.note}</p>
                  </div>
                  <AddControl
                    item={item}
                    qty={getQty(item.id)}
                    onAdd={onAdd}
                    onRemove={onRemove}
                    variant="light"
                    className="mt-0.5"
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-[11px] text-cocoa-600 sm:hidden">
          <span className="h-px w-8 bg-cocoa-900/20" />
          90+ ways to make a day better
          <span className="h-px w-8 bg-cocoa-900/20" />
        </div>
      </div>
    </section>
  );
}
