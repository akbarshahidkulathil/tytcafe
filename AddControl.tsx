import { Minus, Plus } from "lucide-react";
import type { MenuItem } from "../data/menu";
import { cn } from "../utils/cn";

type AddControlProps = {
  item: MenuItem;
  qty: number;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
  variant?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
};

export default function AddControl({
  item,
  qty,
  onAdd,
  onRemove,
  variant = "light",
  size = "md",
  className,
}: AddControlProps) {
  const isDark = variant === "dark";
  const buttonSize = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const iconSize = size === "sm" ? 13 : 15;

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => onAdd(item)}
        aria-label={`Add ${item.name} to your tray`}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border transition-all duration-200 active:scale-90",
          buttonSize,
          isDark
            ? "border-cream-50/30 text-cream-50 hover:border-cream-50 hover:bg-cream-50 hover:text-cocoa-900"
            : "border-cocoa-900/20 text-cocoa-800 hover:border-cocoa-900 hover:bg-cocoa-900 hover:text-cream-50",
          className
        )}
      >
        <Plus size={iconSize} strokeWidth={2.2} />
      </button>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border p-0.5",
        isDark ? "border-cream-50/25 bg-cream-50/10 text-cream-50" : "border-cocoa-900/15 bg-cocoa-900/[0.04] text-cocoa-900",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove one ${item.name}`}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors",
          size === "sm" ? "h-6 w-6" : "h-8 w-8",
          isDark ? "hover:bg-cream-50 hover:text-cocoa-900" : "hover:bg-cocoa-900 hover:text-cream-50"
        )}
      >
        <Minus size={size === "sm" ? 11 : 13} strokeWidth={2.4} />
      </button>
      <span className={cn("min-w-5 text-center font-semibold tabular-nums", size === "sm" ? "text-xs" : "text-sm")}>
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onAdd(item)}
        aria-label={`Add another ${item.name}`}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors",
          size === "sm" ? "h-6 w-6" : "h-8 w-8",
          isDark ? "hover:bg-cream-50 hover:text-cocoa-900" : "hover:bg-cocoa-900 hover:text-cream-50"
        )}
      >
        <Plus size={size === "sm" ? 11 : 13} strokeWidth={2.4} />
      </button>
    </div>
  );
}
