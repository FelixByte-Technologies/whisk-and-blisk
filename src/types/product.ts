export const productCategories = [
  "Brookies",
  "Cakes",
  "Cookies",
  "Savories",
] as const;

export type ProductCategory = (typeof productCategories)[number];
export type ProductFilter = "All" | ProductCategory;

export type Product = {
  name: string;
  description: string;
  price: string;
  badge?: string;
  image: string;
  category: ProductCategory;
};
