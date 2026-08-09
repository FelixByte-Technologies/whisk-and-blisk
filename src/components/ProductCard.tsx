import { ArrowRight } from "lucide-react";
import type { Product } from "../types/product";
import { WhatsAppLink } from "./WhatsAppLink";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-cocoa-900/8 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cocoa-900/8">
      <div className="relative aspect-4/3 overflow-hidden bg-cream-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1.5 text-xs font-bold text-cocoa-700 shadow-sm">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-[.68rem] font-bold uppercase tracking-[.18em] text-cocoa-500">
          {product.category}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-tight text-cocoa-900">
          {product.name}
        </h3>
        <p className="mt-3 min-h-16 text-sm leading-6 text-cocoa-700/70">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-cocoa-900/8 pt-4">
          <span className="text-sm font-bold text-cocoa-900">
            {product.price}
          </span>
          <WhatsAppLink
            aria-label={`Order ${product.name}`}
            className="grid h-9 w-9 place-items-center rounded-full bg-blush-100 text-cocoa-700 transition group-hover:bg-cocoa-700 group-hover:text-white"
          >
            <ArrowRight size={16} />
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}
