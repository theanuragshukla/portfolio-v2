# Personal Portfolio-v2
This is my second attempt at building my personal portfolio website. The first one is deployed [here](https://theanuragshukla.github.io/portfolio). 

## Problems with old portfolio
- built in 2021
- coded it on a phone
- some features break on modern browsers
- not a lot of space
- static spa

## Features of new portfolio
- Well organized code
- dockerized
- separate Astro blog for SEO, written from a web editor
- Dynamically updated via git hooks
- lots of space to add things, while keeping the UI clean

## Blog
The public blog lives at [https://blog.anurags.dev](https://blog.anurags.dev) (Astro SSR on Vercel, source in `blog/`).

- The blog is self-contained: Astro connects directly to MongoDB and exposes its own API routes under `blog/src/pages/api`.
- Astro renders posts on the server for SEO (title/description/OG meta, JSON-LD, sitemap, RSS) — no rebuild needed after publishing.
- Writing happens at [https://blog.anurags.dev/admin](https://blog.anurags.dev/admin), which posts to the same-origin Astro API routes.
- Portfolio `/blog/*` redirects to the external blog (client-side redirect, plus a `301` in `portfolio/nginx.conf`).
- Vercel env for the blog: `MONGO_URL`, `MONGO_DB`, `JWT_SECRET`, `ADMIN_SECRET`. See `blog/.env.example`. No portserver dependency.

## Deployment
- Github pages: [https://theanuragshukla.github.io/portfolio-v2](https://theanuragshukla.github.io/portfolio-v2)
- [https://anurags.tech](https://anurags.tech)
