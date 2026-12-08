import { ArrowDown } from "lucide-react";
import { type CSSProperties, useEffect, useRef } from "react";

const crumbs = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61 + 12) % 100}%`,
  width: `${2 + (index % 5)}px`,
  "--drift-x": `${index % 2 === 0 ? 9 : -9}px`,
  animationDelay: `${-index * 0.49}s`,
  animationDuration: `${6 + (index % 4) * 0.7}s`,
} satisfies CSSProperties & { "--drift-x": string }));

export function HeroSection() {
  const crumbLayer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = crumbLayer.current;
    if (!layer) return;
    const observer = new IntersectionObserver(([entry]) => {
      layer.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(layer);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bakery-hero" aria-labelledby="bakery-headline">
      <div className="brookie-crumbs" ref={crumbLayer} aria-hidden="true">
        {crumbs.map((style) => <span key={style.left} style={style} />)}
      </div>
      <div className="bakery-hero-art">
        <img
          className="brookie-cover"
          src="/images/brookie-cover.webp"
          alt="A split chocolate brookie with crumbs suspended around it"
          fetchPriority="high"
        />
      </div>
      <div className="bakery-hero-copy">
        <p className="bakery-label">Small-batch bakery · Bangalore</p>
        <h1 id="bakery-headline">
          The good kind<br />of <em>messy.</em>
        </h1>
        <p>Gooey brookies, small-batch cookies and cakes worth celebrating.</p>
      </div>
      <div className="bakery-hero-bottom">
        <a className="bakery-button" href="#menu">
          Explore the menu <ArrowDown size={19} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
