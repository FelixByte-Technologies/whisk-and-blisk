# Whisk & Blisk

A responsive showcase site for a home bakery, built with React, TypeScript, Vite 8 and Tailwind CSS 4.

## Run locally

Requires Node.js 20+ and Yarn 1.22.22.

```bash
yarn install
yarn dev
```

## Production build

```bash
yarn build
yarn preview
```

## Customisation

- Product content lives in `src/App.tsx` in the `products` array.
- Images live under `public/images/`.
- Brand colours and fonts are defined in `src/index.css`.
- Replace the generic `wa.me/?text=...` link in `src/App.tsx` with the client’s WhatsApp number for direct ordering, e.g. `https://wa.me/91XXXXXXXXXX?text=...`.
- Replace placeholder social links with the client’s real Instagram/social handles when available.

## Notes

This is a front-end showcase / enquiry site. For payments, inventory, delivery slots or an admin dashboard, add a backend or commerce service separately.
