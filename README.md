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
- The WhatsApp ordering number and prefilled message are configured in `src/config/site.ts`.
- Replace placeholder social links with the client’s real Instagram/social handles when available.

## Notes

This is a front-end showcase / enquiry site. For payments, inventory, delivery slots or an admin dashboard, add a backend or commerce service separately.
