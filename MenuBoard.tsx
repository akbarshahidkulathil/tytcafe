import { useEffect, useMemo, useRef, useState } from "react";
import {
  Apple,
  Citrus,
  Coffee,
  CupSoda,
  Flame,
  IceCreamBowl,
  Nut,
  Phone,
  Search,
  Sandwich,
  Soup,
  Sparkles,
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  cafe,
  families,
  menuCount,
  menuSections,
  type FamilyId,
  type MenuItem,
  type MenuSection,
} from "../data/menu";
import AddControl from "./AddControl";
import { cn } from "../utils/cn";

type MenuBoardProps = {
  getQty: (id: string) => number;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
  searchSignal: number;
};

const sectionIcons: Record<string, LucideIcon> = {
  tea: Coffee,
  "bubble-tea": CupSoda,
  "lemon-blends": Citrus,
  "cold-coffee": Coffee,
  shakes: IceCreamBowl,
  "fresh-juice": Citrus,
  "dry-fruit-shakes": Nut,
  frappes: Sparkles,
  mojitos: CupSoda,
  smoothies: Apple,
  rolls: Sandwich,
  fries: Flame,
  "loaded-fries": Flame,
  "chicken-bits": Utensils,
  momos: Soup,
  burger: Sandwich,
  clubs: Sandwich,
};

export default function MenuBoard({ getQty, onAdd, onRemove, searchSignal }: MenuBoardProps) {
  const [activeFamily, setActiveFamily] = useState<FamilyId | "all">("all");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    setActiveFamily("all");
    const timer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
      inputRef.current?.select();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [searchSignal]);

  const visibleSections = useMemo(() => {
    const search = query.trim().toLowerCase();
    const scoped = menuSections.filter(
      (section) => activeFamily === "all" || section.family === activeFamily
    );

    return scoped
      .map((section) => ({
        ...section,
        items: search
          ? section.items.filter((item) =>
              `${item.name} ${item.tag ?? ""} ${section.name} ${section.blurb}`
                .toLowerCase()
                .includes(search)
            )
          : section.items,
      }))
      .filter((section) => section.items.length > 0);
  }, [activeFamily, query]);

  const visibleCount = visibleSections.reduce((total, section) => total + section.items.length, 0);
  const isFiltering = activeFamily !== "all" || query.trim().length > 0;

  return (
    <section id="menu" className="relative overflow-hidden bg-cocoa-950 pb-16 pt-16 text-cream-50 grain sm:pb-24 sm:pt-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-cream-50/[0.06]" />
        <div className="absolute -left-28 bottom-[20%] h-[380px] w-[380px] rounded-full border border-cream-50/[0.05]" />
        <div className="absolute left-[46%] top-[74px] hidden h-16 w-16 rotate-12 items-center justify-center rounded-full border border-cream-50/10 text-caramel-300/40 lg:flex">
          <Sparkles size={24} strokeWidth={1.2} />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-7 border-b border-cream-50/12 pb-7 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel-300">
              <span className="h-px w-7 bg-caramel-300/60" />
              All-day menu
              <span className="h-px w-7 bg-caramel-300/60" />
            </div>
            <h2 className="max-w-[650px] font-display text-[2.4rem] font-semibold leading-[0.94] tracking-[-0.045em] sm:text-[3.4rem] lg:text-[4rem]">
              Find your new <span className="font-hand text-[1.12em] font-medium italic text-caramel-300">usual.</span>
            </h2>
            <p className="mt-4 max-w-[440px] text-[13px] leading-relaxed text-cream-200/65 sm:text-sm">
              Little rituals, big cravings, all in one place. Search the menu or pick a mood — we&apos;ll handle the
              rest.
            </p>
          </div>

          <div className="w-full xl:w-[330px]">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <div className="group flex h-[50px] items-center gap-3 rounded-full border border-cream-50/20 bg-cream-50/[0.06] px-4 transition-colors focus-within:border-cream-50/55 focus-within:bg-cream-50/[0.09]">
              <Search size={16} className="shrink-0 text-cream-200/60" />
              <input
                ref={inputRef}
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) => {
                  const value = event.target.value;
                  setQuery(value);
                  if (value.trim() && activeFamily !== "all") setActiveFamily("all");
                }}
                placeholder="Search tea, momos, burgers..."
                className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-cream-50 outline-none placeholder:text-cream-200/40 [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream-50/12 text-cream-100 transition-colors hover:bg-cream-50/20"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {families.map((family) => {
              const active = activeFamily === family.id;
              return (
                <button
                  key={family.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFamily(family.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-semibold transition-all duration-200 sm:text-xs",
                    active
                      ? "border-cream-50 bg-cream-50 text-cocoa-950 shadow-[0_6px_20px_-10px_rgba(255,255,255,0.5)]"
                      : "border-cream-50/15 text-cream-100/70 hover:border-cream-50/40 hover:text-cream-50"
                  )}
                >
                  <span className="sm:hidden">{family.short}</span>
                  <span className="hidden sm:inline">{family.label}</span>
                </button>
              );
            })}
          </div>

          <p className="flex shrink-0 items-center gap-2 text-[11px] tabular-nums text-cream-200/50">
            <span className={cn("inline-block h-1.5 w-1.5 rounded-full", visibleCount > 0 ? "bg-sage-400" : "bg-terracotta-400")} />
            {query ? `“${query.trim()}” · ` : ""}
            {visibleCount} of {menuCount} {isFiltering ? "matches" : "favourites"}
          </p>
        </div>

        {visibleSections.length > 0 ? (
          <div key={`${activeFamily}-${query}`} className="animate-fade grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleSections.map((section) => (
              <SectionCard
                key={section.id}
                section={section}
                getQty={getQty}
                onAdd={onAdd}
                onRemove={onRemove}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-cream-50/20 px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-50/8 text-caramel-300">
              <Search size={20} strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">No luck with that one.</h3>
            <p className="mt-1.5 max-w-xs text-sm text-cream-200/60">
              Try a different word, or have a peek at the whole menu. There&apos;s plenty to go around.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveFamily("all");
              }}
              className="mt-5 rounded-full bg-cream-50 px-5 py-2.5 text-xs font-semibold text-cocoa-950 transition-colors hover:bg-cream-200"
            >
              Show me everything
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-cream-50/10 bg-cream-50/[0.045] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terracotta-500 text-cream-50">
              <Phone size={17} strokeWidth={1.9} />
            </span>
            <div>
              <p className="font-display text-[15px] font-semibold text-cream-50">Can&apos;t decide? We&apos;ve got you.</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-cream-200/55">
                Tell us what you&apos;re in the mood for — sweet, spicy, or somewhere in between.
              </p>
            </div>
          </div>
          <a
            href={cafe.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-cream-50/25 px-5 py-3 text-xs font-semibold text-cream-50 transition-all hover:border-cream-50 hover:bg-cream-50 hover:text-cocoa-950"
          >
            Call the cafe · {cafe.phoneDisplay}
          </a>
        </div>

        <p className="mt-5 text-center text-[10px] uppercase tracking-[0.12em] text-cream-200/35">
          All prices in INR · Menu items subject to availability · Made fresh to order
        </p>
      </div>
    </section>
  );
}

function SectionCard({
  section,
  getQty,
  onAdd,
  onRemove,
}: {
  section: MenuSection;
  getQty: (id: string) => number;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
}) {
  const Icon = sectionIcons[section.id] ?? Sparkles;

  return (
    <article className="overflow-hidden rounded-[20px] border border-cream-50/[0.09] bg-cream-50/[0.04] transition-colors hover:border-cream-50/[0.17]">
      <div className="flex items-start gap-3 border-b border-cream-50/[0.09] bg-cream-50/[0.025] px-4 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta-500/16 text-terracotta-400">
          <Icon size={16} strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-[16px] font-semibold leading-tight tracking-[-0.01em] text-cream-50">
              {section.name}
            </h3>
            <span className="shrink-0 font-sans text-[9px] tabular-nums text-cream-200/35">
              {String(section.items.length).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-1 text-[10px] leading-snug text-cream-200/45">{section.blurb}</p>
        </div>
      </div>

      <div className="px-2.5 py-2">
        {section.items.map((item) => (
          <div
            key={item.id}
            className="group/row flex items-center gap-2 rounded-lg px-1.5 py-2 transition-colors hover:bg-cream-50/[0.045]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium leading-snug text-cream-100">{item.name}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                {item.tag && (
                  <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-caramel-300/90">
                    {item.tag}
                  </span>
                )}
                {item.note && (
                  <span className="text-[8px] uppercase tracking-[0.08em] text-cream-200/35">{item.note}</span>
                )}
              </div>
            </div>
            <span className="shrink-0 font-display text-[13px] font-semibold tabular-nums text-cream-100">
              ₹{item.price}
            </span>
            <AddControl item={item} qty={getQty(item.id)} onAdd={onAdd} onRemove={onRemove} variant="dark" size="sm" />
          </div>
        ))}
      </div>
    </article>
  );
}
