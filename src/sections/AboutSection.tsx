import { ArrowDownRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="kitchen" id="about">
      <figure className="kitchen-feature">
        <img
          className="kitchen-photo"
          src="/images/chocolate-strawberry.png"
          alt="Chocolate dessert topped with strawberries"
          loading="lazy"
        />
      </figure>
      <div className="kitchen-copy">
        <p className="bakery-label">From Nikita’s kitchen</p>
        <h2>Home baked.<br /><em>South Bangalore.</em></h2>
        <p>
          Whisk & Blisk is a home bakery near Banashankari and Gubbalala. We bake
          in small batches, from gooey brookie tins to fruit-topped celebration
          cakes and garlic pull-apart bread.
        </p>
        <a className="bakery-text-link" href="#gallery">
          See what’s been baking <ArrowDownRight size={19} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
