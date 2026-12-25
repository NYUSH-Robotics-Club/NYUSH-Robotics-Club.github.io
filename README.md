# NYU Shanghai Robotics Club

Source for [nyushrobotics.club](https://www.nyushrobotics.club/), built with React 18, TypeScript, Vite, React Router and react-i18next.

**[社团日常维护指南](MAINTENANCE.md)** covers results, photos, working groups, recruitment posters and the official WeChat QR code.

## Local development

Use Node 20 to match GitHub Actions.

```sh
npm ci
npm run dev
```

Check types independently before building. Vite transpiles TypeScript without checking it.

```sh
npx tsc --noEmit
npm run build
npm run preview
```

## Editing the site

| File | Responsibility |
| --- | --- |
| [src/data/events.ts](src/data/events.ts) | Bilingual event records, dates, photos, awards, regional rankings and match results. The home page shows the four latest records. |
| [src/data/teams.ts](src/data/teams.ts) | Competition marks, links, team introductions and typed references to the event used for each cover and featured result. |
| [src/data/groups.ts](src/data/groups.ts) | Working group names, descriptions and display order. |
| [src/data/socials.ts](src/data/socials.ts) | Social links, email and recruitment assets. Keep organization metadata in index.html in sync. |
| [src/i18n](src/i18n) | Matching English and Chinese UI strings, including accessible names. |
| [src/styles.css](src/styles.css) and [src/content.css](src/content.css) | Global tokens, self-hosted Archivo, navigation, particle hero, footer and content layouts. |

[Timeline](src/components/Timeline.tsx) renders a single reverse-chronological list. Keep formal prizes in `awards`, rankings in `ranking` and individual wins in `match`. The [gallery](src/components/Lightbox.tsx) opens full-size originals from the current selection. The image button and any detail link are separate controls.

The home hero uses native WebGL2 with a Canvas 2D fallback. Reduced motion shows a static frame. The previous video files remain under `public/videos/` and the contact page uses the campus poster frame. The site loads no autoplay video. Keep the Archivo font local for visitors in mainland China.

### Assets and sources

- [Official branding](https://github.com/NYUSH-Robotics-Club/nyush-robotics-branding) supplies the mechanical dragon, PCB crest, horizontal lockup, VEX U white SVG and transparent RoboMaster mark. Lossless WebP assets and SVGs live in `public/images/brand/`. Check the crop in [brand.ts](src/data/brand.ts) and the header CSS when changing the square dragon artwork.
- For event images, the optional small variant must be 700 pixels wide. Use the actual full-size dimensions in `events.ts` and URL-safe filenames. The club's original media archive is kept outside the site repository.
- RoboMaster 2026 references include the [award list](https://www.robomaster.com/zh-CN/resource/pages/announcement/1913), [individual robot awards](https://www.robomaster.com/zh-CN/resource/pages/announcement/1916) and [entry list](https://www.robomaster.com/zh-CN/resource/pages/announcement/1904).

## GitHub Pages

Pushing to `main` runs [deploy.yml](.github/workflows/deploy.yml) and publishes `dist/`. Preview locally while reviewing changes.

Pages serves static files. The `spaRoutes()` plugin in [vite.config.ts](vite.config.ts) writes a real `dist/<route>/index.html` for each of the seven non-root routes plus `dist/404.html`. Unknown paths render the noindex page. When adding routes, update [App.tsx](src/App.tsx), the Vite list, CI checks and [sitemap.xml](public/sitemap.xml) together. The sitemap uses trailing slashes.

## License

Intended for the NYU Shanghai Robotics Club. No license specified yet.
