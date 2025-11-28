```md
# Add-to-Cart React (Vite + Tailwind)

Simple demo project that uses the Fake Store API, React Router, and a Context-based cart.

## Tech
- React 18
- Vite
- React Router (v6)
- Tailwind CSS

## Setup
1. Clone repo or copy files.
2. Install dependencies:

```bash
npm install
```

3. Install tailwind (if not installed via package.json devDeps) and initialize - this project already includes a basic tailwind config.

4. Run dev server:

```bash
npm run dev
```

Open http://localhost:5173

## Build / Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist` / build output to Netlify (connect GitHub and auto-deploy or drag-and-drop the build folder in Netlify).

## Notes
- Cart persists in localStorage (key `cart_v1`).
- Add/Remove updates state globally via `CartContext`.
- The Cart page shows subtotal, 10% discount, and final price.

---

Good luck — edit styles in `index.css` and Tailwind config to match the Figma if you have one.
```

---

End of document.