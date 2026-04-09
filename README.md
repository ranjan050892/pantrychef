# 🍳 PantryChef

**Decide what to cook based on what you have.** A mobile-first PWA for Indian home cooking.

## Features

- **Today's Suggestions** — 3 daily meal picks (breakfast, lunch, dinner)
- **Ingredient Selection** — Quick-tap chips for 50+ common Indian kitchen items
- **Smart Matching** — Rule-based engine matches your ingredients to 35 curated dishes
- **Recipe Details** — Step-by-step instructions with tap-to-complete
- **Grocery List** — Auto-detects missing ingredients, one-tap add to shopping list
- **Works Offline** — PWA with service worker caching
- **No Login Required** — Zero friction MVP

## Tech Stack

- React 18 + TypeScript
- Vite (fast builds, HMR)
- Tailwind CSS (mobile-first)
- vite-plugin-pwa (service worker, manifest)
- LocalStorage (analytics, state)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 on your phone (same WiFi) or browser.

## Build for Production

```bash
npm run build
npm run preview   # test the production build locally
```

Output goes to `dist/` folder.

---

## Deployment (Vercel — Recommended)

### One-time setup:

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial PantryChef MVP"
   git remote add origin https://github.com/YOUR_USERNAME/pantrychef.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → Sign in with GitHub

3. Click **"Add New Project"** → Import your repo

4. Vercel auto-detects Vite. Just click **Deploy**.

5. Your app is live at `https://pantrychef-xxxx.vercel.app`

### Custom domain (optional):
- In Vercel dashboard → Settings → Domains
- Add your domain (e.g., `pantrychef.in`)
- Update DNS as instructed

### Auto-deploys:
Every `git push` to `main` triggers a new deployment automatically.

---

## Install on iPhone

Since this is a PWA (Progressive Web App), no App Store needed:

1. Open your Vercel URL in **Safari** on iPhone
2. Tap the **Share** button (box with arrow)
3. Scroll down and tap **"Add to Home Screen"**
4. Tap **"Add"**
5. PantryChef icon now appears on your home screen!

It launches full-screen like a native app, works offline, and feels native.

---

## Alternative Hosting Options

| Platform | Cost | Setup |
|----------|------|-------|
| **Vercel** | Free (hobby) | Push to deploy |
| **Cloudflare Pages** | Free (unlimited BW) | Git integration |
| **Netlify** | Free (100GB/mo) | Git integration |
| **AWS S3 + CloudFront** | ~$1-5/mo | Complex but scalable |

---

## Project Structure

```
src/
├── data/
│   ├── recipes.ts        # 35 curated Indian recipes
│   └── ingredients.ts    # 50+ selectable ingredients
├── engine/
│   └── matcher.ts        # Rule-based matching + daily suggestions
├── utils/
│   ├── analytics.ts      # LocalStorage usage tracking
│   └── storage.ts        # Persist selections & grocery list
├── screens/
│   ├── HomeScreen.tsx     # Daily picks + quick actions
│   ├── IngredientsScreen.tsx  # Ingredient selection chips
│   ├── SuggestionsScreen.tsx  # Matched recipes list
│   ├── RecipeDetailScreen.tsx # Full recipe with steps
│   └── GroceryScreen.tsx      # Shopping list
├── components/
│   ├── BottomNav.tsx      # iOS-style tab bar
│   ├── MealCard.tsx       # Daily suggestion card
│   └── RecipeCard.tsx     # Match result card
├── App.tsx
├── main.tsx
├── types.ts
└── index.css
```

## Future Roadmap

- [ ] Daily push notifications (reminder to cook)
- [ ] Personalization (learn from usage patterns)
- [ ] Ingredient scanning (camera → detect items)
- [ ] Regional cuisine filters (South Indian, Punjabi, etc.)
- [ ] Meal planning (weekly calendar)
- [ ] Share recipes with friends
- [ ] Backend API + database (for scaling)
