import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, MessageCircle, Phone, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import type { MenuItem } from "../data/menu";
import { cafe } from "../data/menu";
import AddControl from "./AddControl";
import { asset } from "../utils/asset";

export type CartLine = {
  item: MenuItem;
  qty: number;
};

type TrayDrawerProps = {
  open: boolean;
  lines: CartLine[];
  count: number;
  subtotal: number;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onBrowse: () => void;
};

const thumbMap: Array<[string, string]> = [
  ["boba", asset("/images/hero-drinks.jpg")],
  ["teas-", asset("/images/chai.jpg")],
  ["tea-", asset("/images/chai.jpg")],
  ["cold-", asset("/images/smoothie.jpg")],
  ["shake-", asset("/images/smoothie.jpg")],
  ["smoothie-", asset("/images/smoothie.jpg")],
  ["dry-", asset("/images/smoothie.jpg")],
  ["frappe-", asset("/images/smoothie.jpg")],
  ["momo-", asset("/images/momos-brand.jpg")],
  ["burger-", asset("/images/burger.jpg")],
  ["roll-", asset("/images/wrap.jpg")],
  ["club-", asset("/images/wrap.jpg")],
  ["chicken-", asset("/images/fries.jpg")],
  ["loaded-", asset("/images/fries.jpg")],
  ["fries-", asset("/images/fries.jpg")],
  ["mojito-", asset("/images/mojito.jpg")],
  ["juice-", asset("/images/mojito.jpg")],
  ["lemon-", asset("/images/mojito.jpg")],
];

function thumbFor(id: string) {
  return thumbMap.find(([prefix]) => id.startsWith(prefix))?.[1] ?? asset("/images/hero-drinks.jpg");
}

export default function TrayDrawer({
  open,
  lines,
  count,
  subtotal,
  onClose,
  onAdd,
  onRemove,
  onClear,
  onBrowse,
}: TrayDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const orderSummary = [
    "Hi TYT Cafe! I'd like to place an order:",
    "",
    ...lines.map(({ item, qty }) => `${qty} × ${item.name} — ₹${item.price * qty}`),
    "",
    `Subtotal: ₹${subtotal}`,
    "",
    "Name:",
    "Delivery / Pickup:",
    "Preferred time:",
  ].join("\n");

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderSummary);
      setCopied(true);
      return;
    } catch {
      // Some browsers block the async clipboard API; fall back to a hidden textarea.
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = orderSummary;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copiedWithFallback = document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(copiedWithFallback);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Your TYT tray">
      <button
        type="button"
        aria-label="Close your tray"
        onClick={onClose}
        className="animate-fade absolute inset-0 cursor-default bg-cocoa-950/60 backdrop-blur-[3px]"
      />

      <div className="animate-drawer relative flex h-full w-full max-w-[440px] flex-col bg-cream-50 shadow-2xl">
        <div className="grain relative flex items-start justify-between gap-4 border-b border-cocoa-900/10 bg-cream-100 px-5 py-5 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <ShoppingBag size={11} />
              Your order
            </div>
            <h2 className="mt-1.5 flex items-baseline gap-2 font-display text-[1.8rem] font-semibold leading-none tracking-[-0.04em] text-cocoa-950">
              The good stuff
              <span className="rounded-full bg-cocoa-950 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-cream-50">
                {count}
              </span>
            </h2>
            <p className="mt-1.5 text-[11px] text-cocoa-500">Delivery {cafe.phoneDisplay}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tray"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cocoa-900/15 text-cocoa-800 transition-colors hover:bg-cocoa-900 hover:text-cream-50"
          >
            <X size={17} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-cocoa-900/10 bg-cream-100 text-caramel-500">
              <ShoppingBag size={30} strokeWidth={1.3} />
            </span>
            <h3 className="mt-5 font-display text-[1.45rem] font-semibold tracking-[-0.03em] text-cocoa-950">
              A little empty in here.
            </h3>
            <p className="mt-2 max-w-[270px] text-[12.5px] leading-relaxed text-cocoa-600">
              Your tray is feeling light. Add a signature sip or a proper bite — we&apos;ll keep it warm.
            </p>
            <button
              type="button"
              onClick={onBrowse}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-cocoa-950 px-5 py-3 text-[12px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-800"
            >
              Browse the menu
              <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-cocoa-900/8 px-5 py-3 sm:px-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-cocoa-500">
                {count} {count === 1 ? "item" : "items"} in your tray
              </p>
              <button
                type="button"
                onClick={onClear}
                className="flex items-center gap-1 text-[10px] font-medium text-cocoa-500 transition-colors hover:text-terracotta-600"
              >
                <Trash2 size={11} />
                Clear
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-6">
              <ul className="divide-y divide-cocoa-900/8">
                {lines.map(({ item, qty }) => (
                  <li key={item.id} className="flex items-center gap-3 py-4">
                    <img
                      src={thumbFor(item.id)}
                      alt=""
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold leading-tight text-cocoa-950">{item.name}</p>
                      <p className="mt-0.5 text-[10px] text-cocoa-500">₹{item.price} each</p>
                      <div className="mt-2">
                        <AddControl
                          item={item}
                          qty={qty}
                          onAdd={onAdd}
                          onRemove={onRemove}
                          variant="light"
                          size="sm"
                        />
                      </div>
                    </div>
                    <p className="shrink-0 font-display text-sm font-semibold tabular-nums text-cocoa-950">
                      ₹{item.price * qty}
                    </p>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onBrowse}
                className="mb-4 mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-cocoa-900/20 py-3 text-[11px] font-medium text-cocoa-600 transition-colors hover:border-cocoa-900/40 hover:text-cocoa-900"
              >
                <Sparkles size={12} />
                Add something else
              </button>
            </div>

            <div className="border-t border-cocoa-900/10 bg-cream-100/80 px-5 pb-5 pt-4 sm:px-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.13em] text-cocoa-500">Subtotal</p>
                  <p className="mt-1 text-[10px] text-cocoa-500">Pay at pickup or on delivery</p>
                </div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] tabular-nums text-cocoa-950">
                  ₹{subtotal}
                </p>
              </div>

              <a
                href={cafe.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-cocoa-950 text-[12px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-800"
              >
                <MessageCircle size={16} />
                Order on WhatsApp
                <ArrowRight size={14} />
              </a>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={cafe.phoneHref}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-cocoa-900/20 text-[11px] font-semibold text-cocoa-800 transition-colors hover:bg-cream-200"
                >
                  <Phone size={13} />
                  Call us
                </a>
                <button
                  type="button"
                  onClick={copyOrder}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-cocoa-900/20 text-[11px] font-semibold text-cocoa-800 transition-colors hover:bg-cream-200"
                >
                  {copied ? <Check size={13} className="text-sage-500" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy order"}
                </button>
              </div>
              <p className="mt-2.5 text-center text-[9px] leading-relaxed text-cocoa-500">
                Paste your copied order into the chat so we can confirm availability & delivery.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
