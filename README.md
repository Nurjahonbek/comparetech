# CompareTech — Product Comparison Widget

A standalone React + Vite product comparison widget with 3-language support.

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Features

- **7 laptops** with 9 characteristics each
- **Select up to 3** models to compare side-by-side
- **Diff highlighting** — rows where values differ are accented automatically
- **3 languages** — English (default), O'zbek, Русский — toggle from the top-right menu
- **localStorage persistence** — selection survives page reload
- **`data-testid` attributes** on all interactive elements for test automation

## Language support

| Language | Code | Key |
|----------|------|-----|
| English  | `en` | Default |
| O'zbek   | `uz` | Top-right switcher |
| Русский  | `ru` | Top-right switcher |

Language preference is persisted in `localStorage` under the key `compare_lang`.

## Adding more products

Edit `src/data/products.ts` — each entry is a typed `Product` object:

```ts
{
  id: "p8",
  name: "My Laptop",
  brand: "Brand",
  price: 1200,
  display: "15.6\" FHD IPS",
  processor: "Intel Core i5-1340P",
  ram: "16GB DDR5",
  storage: "512GB SSD",
  battery: "55Wh",
  weight: "1.8 kg",
  rating: 4.3,
  inStock: true,
}
```

## Adding / editing translations

Translations live in `src/i18n/locales/`. Each file exports a typed object:

- `en.ts` — English
- `uz.ts` — Uzbek
- `ru.ts` — Russian

To add a new language, create a new locale file and register it in `src/i18n/index.ts`.

## Tech stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- shadcn/ui components (Radix UI)
- i18next + react-i18next
- wouter (lightweight router)
