Tailwind CSS Setup

To add Tailwind CSS to this Vite project, run:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then make sure your `tailwind.config.cjs` content paths include `./index.html` and `./src/**/*.{js,jsx,ts,tsx}` and import `./src/index.css` in `src/main.jsx` (this repo already imports it). Restart the dev server after installing.

Notes:
- `src/index.css` contains the `@tailwind` directives and a few base styles.
- You can edit `tailwind.config.cjs` to extend the design system.
