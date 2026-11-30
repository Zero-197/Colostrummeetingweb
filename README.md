# II International Scientific Meeting on Colostrum — Website

Official website for the **II International Scientific Meeting on Colostrum**, held at the University of Guelph (Canada) on 20–23 May 2026. It gave researchers, speakers and sponsors one place to find the program, register, submit abstracts and plan their trip.

I built it end to end and maintained it from the first version (May 2025) until the event.

![Home page](docs/screenshots/home.png)

## Features

- **14 statically generated pages:** welcome, general info, venue, organizing committee, program, registration, speakers, accommodation and travel, Producer Day, sponsors, attractions, abstract submission and special events.
- **Typed, data-driven conference program:** the schedule is described as typed TypeScript data (`ProgramDay → ProgramVenue → ProgramEvent`). The page renders it as a timeline with one tab per day, a badge per session type (keynote, oral, student competition…) and a Google Maps link for each venue.
- **Responsive navigation:** a two-row menu on desktop and a slide-in sheet menu on mobile, with the active page highlighted.
- **Sponsor tiers:** gold and silver sponsors shown as logo cards that link to each sponsor's site.
- **Static output:** every route is prerendered at build time, so the site can be served from any static host or with `next start`.

| Program | Sponsors | Mobile |
| --- | --- | --- |
| ![Program](docs/screenshots/program.png) | ![Sponsors](docs/screenshots/sponsors.png) | ![Mobile](docs/screenshots/home-mobile.png) |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19
- TypeScript
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com) components built on Radix UI (button, card, badge, sheet)
- [lucide-react](https://lucide.dev) icons
- ESLint (`next/core-web-vitals`, `next/typescript`)

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm start        # serve the build on http://localhost:4000
npm run lint
```

## Project structure

```
src/
├── app/                 # one folder per route (App Router)
│   ├── layout.tsx       # shared layout: font, navigation and footer
│   ├── page.tsx         # welcome page
│   ├── program/         # data-driven schedule with day tabs
│   ├── sponsors/        # sponsor tiers
│   └── …                # remaining pages
├── components/
│   ├── navigation.tsx   # responsive header and menu
│   ├── footer.tsx
│   └── ui/              # shadcn/ui components
└── lib/utils.ts         # cn() class-name helper
public/                  # logos, speaker photos, maps and documents
```

## License

The source code is released under the [MIT License](LICENSE). The event content, speaker photos and sponsor logos belong to the meeting's organizers and to the respective companies, and are not covered by that license.
