import { ChevronDown } from "lucide-react";
import { LogoMark } from "../components/LogoMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-cocoa-900/8 bg-white/50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <LogoMark />
        <p className="text-sm text-cocoa-700/60">
          © {new Date().getFullYear()} Whisk & Blisk. Handmade with a little
          extra love.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cocoa-700"
        >
          Back to top <ChevronDown className="rotate-180" size={15} />
        </a>
      </div>
    </footer>
  );
}
