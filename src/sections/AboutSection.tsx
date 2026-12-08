import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

import { useScrollReveal } from "../lib/motion";

export function AboutSection() {
  const reveal = useScrollReveal();

  return (
    <section className="kitchen" id="about">
      <motion.figure className="kitchen-feature" {...reveal}>
        <img
          className="kitchen-photo"
          src="/images/fruit-cake.png"
          alt="Fresh fruit celebration cake"
          loading="lazy"
        />
      </motion.figure>
      <motion.div className="kitchen-copy" {...reveal}>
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
      </motion.div>
    </section>
  );
}
