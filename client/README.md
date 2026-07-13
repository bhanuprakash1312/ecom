# Mela Marketplace — React Components

A multi-category e-commerce UI (home, login, all-categories, and product detail
pages) built as small, single-responsibility React components.

## Structure

```
src/
  data/
    categories.js       16 category definitions (label + lucide icon)
    products.js          8 sample products with highlights + reviews
  utils/
    helpers.js           pad(), computeOffers(), getBreakdown()
  components/
    Stars.jsx            star rating display
    PriceTag.jsx          rotated discount tag used on product cards
    Toast.jsx             bottom toast notification
    UtilityBar.jsx        top delivery/help strip
    Header.jsx             logo, search, account/wishlist/cart
    SideMenu.jsx            slide-in drawer nav
    CategoryStrip.jsx       horizontal scrollable category row
    Hero.jsx                two promo banners
    DealTimer.jsx           self-contained live countdown
    ProductCard.jsx         single product tile
    ProductGrid.jsx         grid + empty state + filter chip
    TrustStrip.jsx          delivery/COD/returns/payment badges
    Footer.jsx
  pages/
    HomePage.jsx           composes CategoryStrip + Hero + DealTimer + ProductGrid + TrustStrip
    CategoriesPage.jsx     "shop by category" full grid, searchable
    LoginPage.jsx          login/signup form, owns its own form state
    ProductPage.jsx        composes the four files below
    product/
      ProductGallery.jsx
      ProductInfo.jsx      price, bank offers, quantity, CTAs, highlights
      ReviewsSection.jsx   rating breakdown + review list + helpful votes
      RelatedProducts.jsx
  App.jsx                  owns shared state (cart, wishlist, auth, nav) and wires pages together
  main.jsx                 ReactDOM entry point
  fonts.css                Google Fonts import + font-family utility classes
```

## State ownership

`App.jsx` is the single source of truth for state that's shared across pages:
cart count, wishlist set, logged-in user, current view/category/search query.
Everything else (login form fields, the deal countdown, individual review
"helpful" votes) is owned locally by the component that uses it, so those
don't cause the whole app to re-render.

Data flows down as props; actions flow up as callback props
(`onAddToCart`, `onToggleWishlist`, `onOpenProduct`, etc.) — no context or
external state library needed at this size.

## Running this

This is component source, not a full project scaffold. To use it:

1. Create a React app (Vite is simplest: `npm create vite@latest my-app -- --template react`).
2. Install dependencies:
   ```
   npm install lucide-react
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
3. Set up Tailwind's content paths in `tailwind.config.js` to include `./src/**/*.{js,jsx}`,
   and add the `@tailwind base/components/utilities` directives to an `index.css`.
4. Copy the `src/` folder from this project into yours (merge `main.jsx`/`index.css`
   with whatever Vite scaffolded).
5. `npm run dev`.

## Known simplifications

- Login accepts any non-empty email/password — there's no real backend auth.
- Cart and wishlist reset on refresh — no persistence layer is wired up.
- Product images are lucide icons on gradient backgrounds, standing in for real photography.
