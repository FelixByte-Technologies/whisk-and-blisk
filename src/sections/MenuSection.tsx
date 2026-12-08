import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { products } from "../data/content";
import { productCategories, type ProductFilter } from "../types/product";

const filters: ProductFilter[] = ["All", ...productCategories];

export function MenuSection() {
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
      <div className="bakery-menu-top">
        <h2>At the <em>counter.</em></h2>
        <p>Small batches, baked to order.<br />Custom flavours available on WhatsApp.</p>
      </div>

      <div className="bakery-counter">
        {selectedProduct && (
          <figure className="counter-photo" key={selectedProduct.name}>
            <div className="counter-photo-frame">
              <img src={selectedProduct.image} alt={selectedProduct.name} loading="lazy" />
            </div>
            <figcaption>
              <span className="bakery-label">{selectedProduct.category}</span>
              <span className="counter-photo-name">{selectedProduct.name}</span>
            </figcaption>
          </figure>
        )}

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
              const detailsId = `bake-details-${index}`;

              return (
                <article key={product.name} className="counter-item" data-selected={isSelected}>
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
                  <div id={detailsId} hidden={!isSelected} className="counter-details">
                    <p>{product.description}</p>
                    <div className="counter-order">
                      <strong>{product.price}</strong>
                      <WhatsAppLink aria-label={`Order ${product.name} on WhatsApp`}>
                        Order on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                      </WhatsAppLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
