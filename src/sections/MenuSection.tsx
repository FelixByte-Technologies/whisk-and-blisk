import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { products } from "../data/content";
import { productCategories, type ProductFilter } from "../types/product";

const filters: readonly ProductFilter[] = ["All", ...productCategories];

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("All");
  const visibleProducts = useMemo(
    () =>
      activeFilter === "All"
        ? products
        : products.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  const filterControls = (
    <div
      className="flex max-w-full gap-2 overflow-x-auto pb-1"
      aria-label="Filter products"
    >
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => setActiveFilter(filter)}
          aria-pressed={activeFilter === filter}
          className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${activeFilter === filter ? "bg-cocoa-700 text-white" : "border border-cocoa-900/10 bg-white text-cocoa-700 hover:border-cocoa-500/40"}`}
        >
          {filter}
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="menu"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"
    >
      <SectionHeading
        eyebrow="The bake counter"
        title="Made for cravings, gifting & celebrating."
        description="Browse customer favourites and signature treats. Custom flavours and celebration orders can be discussed on WhatsApp."
        action={filterControls}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
      <div className="mt-10 rounded-[1.75rem] bg-sage-100 px-6 py-5 sm:flex sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm leading-6 text-cocoa-700">
          <strong className="text-cocoa-900">Brookie tin sizes:</strong> Small
          tins start at ₹280. Bigger 5-inch tins range from ₹600–₹695 depending
          on flavour.
        </p>
        <WhatsAppLink className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-cocoa-700 sm:mt-0">
          Get full menu <ArrowRight size={16} />
        </WhatsAppLink>
      </div>
    </section>
  );
}
