import { motion } from "framer-motion";
import { galleryImages } from "../data/content";

import { useScrollReveal } from "../lib/motion";

export function GallerySection() {
  const reveal = useScrollReveal();

  return (
    <section className="bakery-gallery" id="gallery" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">Past <em>bakes.</em></h2>
      <div className="gallery-photos">
        {galleryImages.map(({ src, alt }, index) => (
          <motion.figure
            key={src}
            className="gallery-photo"
            {...reveal}
            transition={{ ...reveal.transition, delay: reveal.initial === false ? 0 : index % 3 * 0.06 }}
          >
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>{alt}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
