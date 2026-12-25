# Riki Pangestu Aji — Portfolio

Interactive product design portfolio and photography gallery built with React, Three.js, TypeScript and Vite.

Use Node.js 22.13+ and run `npm ci --prefix portfolio-web --ignore-scripts`, then `npm run dev:portfolio`.

Run `npm run build:portfolio` for a production build in `portfolio-web/dist`. Vercel uses the build settings in `vercel.json`.

The home page is in `components/disk-home.tsx`. Project details and the photography route are handled by `portfolio-web/main.tsx`.

Run `npm audit --prefix portfolio-web` to check the locked dependencies. Keep development and preview servers on loopback. Deploy with the security headers defined in `vercel.json`.
