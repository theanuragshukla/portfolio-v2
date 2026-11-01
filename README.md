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

- Posts are stored in MongoDB and served by `portserver` under `/blog`.
- Astro renders posts on the server for SEO (title/description/OG meta, sitemap, RSS) — no rebuild needed after publishing.
- Writing happens at [https://blog.anurags.dev/admin](https://blog.anurags.dev/admin), which uses the portserver blog API.
- Portfolio `/blog/*` redirects to the external blog (client-side redirect, plus a `301` in `portfolio/nginx.conf`).
- Vercel env for the blog: `PORTSERVER_URL` (server-side reads) and `PUBLIC_PORTSERVER_URL` (browser editor). See `blog/.env.example`.

## Deployment
- Github pages: [https://theanuragshukla.github.io/portfolio-v2](https://theanuragshukla.github.io/portfolio-v2)
- [https://anurags.tech](https://anurags.tech)
