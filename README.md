# ShopDash — Loading Skeletons, Error Messages, and Empty States

ShopDash is a React-based e-commerce admin dashboard including Dashboard overview, Recent Orders, Product Inventory, and Customer list screens. This project implements production-grade handling for loading, error, and empty states using reusable components and consistent layouts.

---

## Live Deployment

- **Vercel Deployment URL**: [https://shopdash-states.vercel.app](https://shopdash-states.vercel.app)

---

## Features

- **Pulsing Skeletons (`SkeletonCard`)**: Reusable and layout-aware skeletons matching the visual content shapes for cards, tables, grids, and dashboard stats.
- **Actionable Errors (`ErrorMessage`)**: Informative descriptions explaining what went wrong and what the user can do, complete with a functional "Try Again" (retry) trigger.
- **Empty States (`EmptyState`)**: Clean, illustrative empty lists with descriptive messages and Call-to-Actions (CTAs).

---

## Local Development & Verification

### Install Dependencies
```bash
npm install
```

### Run Dev Server
```bash
# Since the folder name contains space/special character '&', run node wrapper directly on Windows:
node node_modules/vite/bin/vite.js
```

### Production Build
```bash
node node_modules/vite/bin/vite.js build
```

---

## State Audit Documentation

See [STATES-AUDIT.md](./STATES-AUDIT.md) for the detailed Move 1 & 2 gap analysis, loading strategies, and planned copy/CTAs for each screen.
