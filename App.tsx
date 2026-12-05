import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Featured from "./components/Featured";
import MenuBoard from "./components/MenuBoard";
import Story from "./components/Story";
import Delivery from "./components/Delivery";
import Visit from "./components/Visit";
import InstagramSection from "./components/InstagramSection";
import Footer from "./components/Footer";
import TrayDrawer, { type CartLine } from "./components/TrayDrawer";
import Toast, { type ToastData } from "./components/Toast";
import MobileQuickBar from "./components/MobileQuickBar";
import WebsiteDownload from "./components/WebsiteDownload";
import DownloadPage from "./components/DownloadPage";
import { findItem, type MenuItem } from "./data/menu";
import { websiteDownloadsEnabled } from "./utils/downloads";

type CartState = Record<string, number>;

const CART_STORAGE_KEY = "tyt-cafe-tray-v1";

function readStoredCart(): CartState {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object") return {};
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(
        ([id, qty]) => findItem(id) && typeof qty === "number" && Number.isFinite(qty) && qty > 0
      )
    ) as CartState;
  } catch {
    return {};
  }
}

export default function App() {
  const [cart, setCart] = useState<CartState>(readStoredCart);
  const [trayOpen, setTrayOpen] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [searchSignal, setSearchSignal] = useState(0);
  const [downloadView, setDownloadView] = useState(
    () => websiteDownloadsEnabled && window.location.hash === "#download"
  );

  useEffect(() => {
    const onHashChange = () => {
      const showDownloads = websiteDownloadsEnabled && window.location.hash === "#download";
      setDownloadView(showDownloads);
      if (showDownloads) {
        setTrayOpen(false);
        setToast(null);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (downloadView) return;
    const id = window.location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [downloadView]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage can be unavailable in private browsing; the tray still works in memory.
    }
  }, [cart]);

  const addItem = (item: MenuItem) => {
    setCart((current) => ({ ...current, [item.id]: (current[item.id] ?? 0) + 1 }));
    setToast({ id: Date.now(), message: `${item.name} added to your tray` });
  };

  const removeItem = (id: string) => {
    setCart((current) => {
      const next = { ...current };
      if (!next[id]) return current;
      next[id] -= 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const lines: CartLine[] = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const item = findItem(id);
          return item ? { item, qty } : null;
        })
        .filter((line): line is CartLine => line !== null),
    [cart]
  );

  const count = useMemo(() => lines.reduce((total, line) => total + line.qty, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.item.price * line.qty, 0),
    [lines]
  );

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBrowseFromTray = () => {
    setTrayOpen(false);
    if (downloadView) window.location.hash = "menu";
    else window.setTimeout(scrollToMenu, 120);
  };

  const handleSearch = () => {
    setSearchSignal((signal) => signal + 1);
    if (downloadView) {
      window.location.hash = "menu";
      window.setTimeout(() => document.getElementById("menu-search")?.focus({ preventScroll: true }), 450);
    } else scrollToMenu();
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <a
        href={downloadView ? "#download" : "#menu"}
        className="sr-only z-[70] rounded-full bg-cocoa-950 px-4 py-2 text-sm text-cream-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {downloadView ? "Skip to downloads" : "Skip to the menu"}
      </a>

      <Header
        cartCount={count}
        onOpenCart={() => setTrayOpen(true)}
        onSearch={handleSearch}
        isDownloadPage={downloadView}
      />

      {websiteDownloadsEnabled && downloadView ? <DownloadPage /> : (
        <>
          <WebsiteDownload />
          <main>
            <Hero />
            <Marquee />
            <Featured
              getQty={(id) => cart[id] ?? 0}
              onAdd={addItem}
              onRemove={removeItem}
              onBrowse={scrollToMenu}
            />
            <MenuBoard
              getQty={(id) => cart[id] ?? 0}
              onAdd={addItem}
              onRemove={removeItem}
              searchSignal={searchSignal}
            />
            <Story />
            <Delivery />
            <Visit />
            <InstagramSection />
          </main>
          <Footer />
        </>
      )}

      {!trayOpen && !downloadView && <MobileQuickBar />}

      <TrayDrawer
        open={trayOpen}
        lines={lines}
        count={count}
        subtotal={subtotal}
        onClose={() => setTrayOpen(false)}
        onAdd={addItem}
        onRemove={removeItem}
        onClear={() => setCart({})}
        onBrowse={handleBrowseFromTray}
      />

      {!trayOpen && <Toast toast={toast} onView={() => setTrayOpen(true)} />}
    </div>
  );
}
