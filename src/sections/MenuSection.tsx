import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { products } from "../data/content";
import { gentleEase, useScrollReveal } from "../lib/motion";
import { productCategories, type ProductFilter } from "../types/product";
import { CounterPhoto } from "./CounterPhoto";

const filters: ProductFilter[] = ["All", ...productCategories];

export function MenuSection() {
  const reveal = useScrollReveal();
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : 0.32, ease: gentleEase };
  const [filter, setFilter] = useState<ProductFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const visibleProducts = filter === "All"
    ? products
    : products.filter((product) => product.category === filter);
  const selectedProduct = visibleProducts[selectedIndex];

  function selectFilter(nextFilter: ProductFilter) {
    setFilter(nextFilter);
    setSelectedIndex(0);
  }

  return (
    <section id="menu" className="bakery-menu">
      <motion.div className="bakery-menu-top" {...reveal}>
        <h2>At the <em>counter.</em></h2>
        <p>Small batches, baked to order.<br />Custom flavours available on WhatsApp.</p>
      </motion.div>

      <div className="bakery-counter">
        {selectedProduct && <CounterPhoto product={selectedProduct} filter={filter} />}

        <div className="counter-panel">
          <div className="bakery-filters" role="group" aria-label="Filter the menu">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => selectFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="counter-list">
            {visibleProducts.map((product, index) => {
              const isSelected = selectedIndex === index;
              const detailsId = `bake-details-${products.indexOf(product)}`;

              return (
                <motion.article
                  key={product.name}
                  className="counter-item"
                  data-selected={isSelected}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={transition}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      aria-controls={detailsId}
                      onClick={() => setSelectedIndex(index)}
                    >
                      <span>{product.name}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </h3>
                  <motion.div
                    id={detailsId}
                    className="counter-details-motion"
                    initial={false}
                    animate={{ height: isSelected ? "auto" : 0, opacity: isSelected ? 1 : 0 }}
                    transition={transition}
                    inert={!isSelected}
                    aria-hidden={!isSelected}
                  >
                    <div className="counter-details">
                      <p>{product.description}</p>
                      <div className="counter-order">
                        <strong>{product.price}</strong>
                        <WhatsAppLink aria-label={`Order ${product.name} on WhatsApp`}>
                          Order on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                        </WhatsAppLink>
                      </div>
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
