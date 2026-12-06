# Heaven Eleven — Handmade & Personalised Gifting

Official storefront web application for **Heaven Eleven** (`@heaven_.eleven`), built with React, TypeScript, Vite, and Tailwind CSS.

## Quick Configuration Before Deployment

1. **WhatsApp Business Number**
   Configured in `src/config/brand.ts` (`919944981323` / `+91 99449 81323`). Update `whatsappNumber` there if it ever changes.

2. **Update Product Prices & Catalogue**
   Open `src/data/products.ts` to:
   - Set `price` strings (for example `'₹1,299'`) when ready.
   - Add new creations or product photography to `public/images/` and the `PRODUCTS` array.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Deploy directly to Vercel by importing this directory (`heaven-eleven`). `vercel.json` is pre-configured for SPA routing and static asset serving.
