export const navigationItems = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Order", href: "#order" },
] as const;

const orderMessage =
  "Hi Whisk & Blisk! I would love to place an order. Please share today’s availability and ordering details.";

export const whatsappHref = `https://wa.me/919547196947?text=${encodeURIComponent(orderMessage)}`;
