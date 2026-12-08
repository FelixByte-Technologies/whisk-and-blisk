import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { gentleEase, useScrollReveal } from "../lib/motion";
import type { Product, ProductFilter } from "../types/product";

type CounterPhotoProps = { product: Product; filter: ProductFilter };

function BakeImage({ product }: { product: Product }) {
  const isPresent = useIsPresent();
  const reduceMotion = useReducedMotion();

  return (
    <motion.img
      src={product.image}
      alt={product.name}
      aria-hidden={!isPresent}
      decoding="async"
      initial={reduceMotion ? false : { opacity: 0, scale: 1.06, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, transition: { delay: reduceMotion ? 0 : 0.36, duration: reduceMotion ? 0 : 0.06 } }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: gentleEase }}
    />
  );
}

export function CounterPhoto({ product, filter }: CounterPhotoProps) {
  const [displayed, setDisplayed] = useState({ product, filter });
  const reveal = useScrollReveal();

  useEffect(() => {
    if (displayed.product === product && displayed.filter === filter) return;
    if (displayed.product.image === product.image) {
      setDisplayed({ product, filter });
      return;
    }

    let current = true;
    const image = new Image();
    image.src = product.image;
    const showProduct = () => {
      if (current) setDisplayed({ product, filter });
    };
    void image.decode().then(showProduct, showProduct);

    return () => { current = false; };
  }, [displayed, filter, product]);

  return (
    <motion.figure className="counter-photo" {...reveal}>
      <div className="counter-photo-frame">
        <AnimatePresence initial={false}>
          <BakeImage key={`${displayed.filter}:${displayed.product.name}`} product={displayed.product} />
        </AnimatePresence>
      </div>
      <figcaption>
        <span className="bakery-label">{displayed.product.category}</span>
        <span className="counter-photo-name">{displayed.product.name}</span>
      </figcaption>
    </motion.figure>
  );
}
