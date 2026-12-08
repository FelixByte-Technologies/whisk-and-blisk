import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="bakery-header">
      <a href="#top" className="bakery-wordmark">
        Whisk <i>&</i> Blisk<span>Bakes by Nikita</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#menu">The menu</a>
        <a href="#about">Our kitchen</a>
      </nav>
      <a className="bakery-header-order" href="#order">
        Order <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </header>
  );
}
