# Brewhaus & Co. — Cafe & Coffee Shop Website

A production-ready, modern cafe website built with React 19, Vite, Tailwind CSS,
Framer Motion, React Router, and Axios — architected so a Laravel REST API can be
dropped in later without touching any UI component.

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

```bash
npm run build     # production build to /dist
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project Structure

```
src/
  api/           # axios instance (client.js) shared by every service
  services/      # one file per resource — menu, category, testimonial,
                  # blog, gallery, faq, contact, reservation.
                  # Each method returns a Promise; today it resolves demo
                  # data, later it becomes `apiClient.get('/endpoint')`.
  hooks/         # useAsync, useDebounce, useScrollPosition, useLocalStorage,
                  # usePageMeta
  context/       # ThemeContext (dark mode) + ToastContext (notifications)
  pages/         # one component per route (Home, Menu, MenuDetails, ...)
  components/    # reusable UI building blocks (Navbar, MenuCard, Modal, ...)
    home/        # Home-page-only sections (Hero, WhyChooseUs, ...)
  layouts/       # MainLayout (Navbar + Footer shell)
  routes/        # centralized route table, lazy-loaded per page
  data/          # demo JSON-like data consumed by services
  utils/         # formatters, validators, class-name helper
  constants/     # site info, nav links
```

## Connecting the Laravel Backend

1. Set `VITE_API_URL` in `.env` to your Laravel API base URL
   (e.g. `http://localhost:8000/api`).
2. Flip `VITE_USE_MOCK=false` in `.env`.
3. That's it — every service in `src/services/` already has the matching
   `apiClient.get/post(...)` call written and ready; no component changes
   needed. Expected endpoints:

   ```
   GET  /api/menu            GET /api/menu/:slug     GET /api/menu/search?q=
   GET  /api/categories
   GET  /api/testimonials
   GET  /api/blog            GET /api/blog/:slug
   GET  /api/gallery
   GET  /api/faq
   POST /api/contact
   POST /api/newsletter
   POST /api/reservations
   ```

4. Auth: `src/api/client.js` already attaches a `Bearer` token from
   `localStorage.auth_token` if present, and normalizes error responses
   (`message`, `status`, `errors`) so components don't need to know
   whether an error came from axios, the network, or Laravel validation.

## Design System

- **Palette**: cream / espresso / coffee-brown / gold accents, defined as
  Tailwind tokens in `tailwind.config.js`.
- **Type**: Fraunces (display serif) for headings, Manrope for body copy,
  JetBrains Mono for prices and eyebrow labels.
- **Motion**: Framer Motion is used for scroll-reveal, hover, and page
  transitions — subtle by design, no motion sickness triggers.
- **Dark mode**: toggle in the navbar, persisted to `localStorage`,
  implemented via Tailwind's `class` strategy.

## Notes

- All images are placeholder URLs from Unsplash, kept inside `src/data/`
  so swapping them for your own CDN assets is a one-line change per item.
- Forms (contact, reservation, newsletter) simulate success via
  `Promise.resolve()` today and are already wired to `apiClient.post(...)`
  behind the `USE_MOCK` flag.
