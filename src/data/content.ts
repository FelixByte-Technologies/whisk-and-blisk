import type { Product } from "../types/product";

export const products: Product[] = [
  {
    name: "Milk & White Chocolate Brookie",
    description:
      "Fudgy brownie meets soft-baked cookie with milk & white chocolate in every bite.",
    price: "From ₹280",
    badge: "Bestseller",
    image: "/images/brownies.png",
    category: "Brookies",
  },
  {
    name: "Nutella Brookie Tin",
    description:
      "Deep chocolate brookie with a generous, gooey Nutella centre.",
    price: "From ₹290",
    image: "/images/cookie-tins.png",
    category: "Brookies",
  },
  {
    name: "Ferrero Rocher Brookie",
    description:
      "Chocolate-hazelnut indulgence made for gifting, sharing, or not sharing at all.",
    price: "From ₹310",
    badge: "Gift favourite",
    image: "/images/heart-cookies.png",
    category: "Brookies",
  },
  {
    name: "Almond, Pista & Biscoff Brookie",
    description:
      "Nutty, caramel-spiced and full of texture with a rich Biscoff finish.",
    price: "From ₹349",
    image: "/images/cookie-tins.png",
    category: "Brookies",
  },
  {
    name: "Fresh Fruit Celebration Cake",
    description:
      "Cloud-soft cream, seasonal fruit and a light sponge for joyful celebrations.",
    price: "Custom order",
    image: "/images/fruit-cake.png",
    category: "Cakes",
  },
  {
    name: "Pineapple Upside-Down Cake",
    description: "Golden, caramelised pineapple over a tender tea-time cake.",
    price: "Custom order",
    image: "/images/pineapple-upside-down.png",
    category: "Cakes",
  },
  {
    name: "Chocolate Chunk Heart Cookies",
    description:
      "Buttery, tender cookies studded with chocolate and shaped for gifting.",
    price: "Custom order",
    image: "/images/heart-cookies.png",
    category: "Cookies",
  },
  {
    name: "Herbed Pull-Apart Bread",
    description:
      "Pillowy pull-apart bread finished with garlic, herbs and a savoury glaze.",
    price: "Custom order",
    image: "/images/garlic-pull-apart.png",
    category: "Savories",
  },
];

export const galleryImages = [
  { src: "/images/cookie-tins.png", alt: "Whisk & Blisk cookie gift tins" },
  { src: "/images/fruit-cake.png", alt: "Fresh fruit cream celebration cake" },
  {
    src: "/images/tea-cake.png",
    alt: "Freshly baked golden tea cake in a baking tin",
  },
  {
    src: "/images/chocolate-strawberry.png",
    alt: "Chocolate dessert with strawberries",
  },
  {
    src: "/images/pineapple-upside-down.png",
    alt: "Pineapple upside-down cake",
  },
  { src: "/images/brownies.png", alt: "Freshly baked chocolate brownies" },
  { src: "/images/pancakes.png", alt: "Pancake stack topped with berries" },
] as const;
