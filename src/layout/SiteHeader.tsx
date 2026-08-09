import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "../components/LogoMark";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { navigationItems } from "../config/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa-900/5 bg-cream-50/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <LogoMark />
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-cocoa-700 md:flex"
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              className="transition hover:text-cocoa-900"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <WhatsAppLink className="inline-flex items-center gap-2 rounded-full bg-cocoa-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cocoa-900">
            <MessageCircle size={16} /> Order on WhatsApp
          </WhatsAppLink>
        </div>
        <button
          type="button"
          className="relative grid h-10 w-10 place-items-center rounded-full border border-cocoa-900/10 transition-colors duration-300 hover:bg-cream-100 md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
        >
          <Menu
            size={20}
            className={`absolute transition-all duration-300 ease-out ${menuOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
            aria-hidden="true"
          />
          <X
            size={20}
            className={`absolute transition-all duration-300 ease-out ${menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
            aria-hidden="true"
          />
        </button>
      </div>
      <div
        id="mobile-navigation"
        className={`grid bg-cream-50 transition-[grid-template-rows,opacity,border-color] duration-300 ease-out md:hidden ${menuOpen ? "grid-rows-[1fr] border-t border-cocoa-900/5 opacity-100" : "pointer-events-none grid-rows-[0fr] border-t border-transparent opacity-0"}`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden">
          <nav
            className="grid gap-2 px-5 py-4 text-sm font-semibold text-cocoa-700"
            aria-label="Mobile navigation"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                className={`rounded-xl px-3 py-3 transition-[transform,opacity,background-color] duration-300 hover:bg-cream-100 ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? undefined : -1}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
