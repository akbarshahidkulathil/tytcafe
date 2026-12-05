import { BookOpen, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "./icons";
import { cafe } from "../data/menu";

const actions = [
  { label: "Menu", icon: BookOpen, href: "#menu", external: false },
  { label: "Call", icon: Phone, href: cafe.phoneHref, external: false },
  { label: "Directions", icon: MapPin, href: cafe.directionsUrl, external: true },
  { label: "Instagram", icon: InstagramIcon, href: cafe.instagram, external: true },
];

export default function MobileQuickBar() {
  return (
    <nav
      aria-label="Quick access"
      className="fixed inset-x-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
    >
      <div className="grid grid-cols-4 rounded-[20px] border border-cream-50/15 bg-cocoa-950/95 p-1.5 shadow-[0_20px_45px_-12px_rgba(36,18,11,0.7)] backdrop-blur-xl">
        {actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noreferrer" : undefined}
            className="group flex flex-col items-center gap-1 rounded-[14px] px-1 py-2 text-cream-200/70 transition-colors hover:bg-cream-50/8 hover:text-cream-50 active:bg-cream-50/12"
          >
            <action.icon size={17} strokeWidth={1.8} />
            <span className="text-[8.5px] font-medium tracking-[0.02em]">{action.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
