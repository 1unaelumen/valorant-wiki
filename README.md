# Valorant Wiki

A fan-made wiki for **VALORANT**, built with **React + Vite + Tailwind CSS** for the SE 3355 Web Programming midterm project.
All content (agents, weapons, maps, ranks) is fetched live from the public [valorant-api.com](https://valorant-api.com) — no API key needed.

## Features

### Requirements
| Requirement | Where |
|---|---|
| Home page with intro + navigation | `/` – hero, live counts from the API, random featured agent, section links |
| 3+ listing pages | `/agents`, `/weapons`, `/maps`, `/ranks` |
| Detail pages with dynamic routing | `/agents/:id`, `/weapons/:id`, `/maps/:id` (each with related items) |
| Search & filtering | Search on every list; filter agents by role, weapons by category, maps by type; weapon sorting |
| Pagination / Load more | Agents page (12 at a time, resets when filters change) |
| Loading & error states | "Loading…" message, error box with **Try again** button |
| Navbar + React Router | Navbar with active link, responsive mobile menu |
| Responsive | Mobile-first Tailwind grid layouts |

### Extras
- **Weapon comparison tool** (`/compare?a=…&b=…`) – side-by-side stats, winner highlighted, shareable URL
- **Minimap with callouts** – callout points drawn on the minimap using the API's coordinate multipliers
- **Favorites** – star any agent / weapon / map, saved in `localStorage`, own page with counter in navbar
- **Ability viewer** – click abilities to read descriptions, with in-game key labels (C / Q / E / X)
- **Shareable filters** – search and filter state is stored in the URL query string
- **Random agent** button, debounced search, in-memory request cache, 404 page, dynamic page titles

## Project structure

```
src/
├── services/api.js        # all API calls + in-memory cache
├── hooks/                 # useFetch, useDebounce, useLocalStorage, useQueryState, useDocumentTitle
├── context/               # FavoritesContext
├── utils/                 # formatting helpers, weapon stat definitions
├── components/
│   ├── layout/            # Navbar, Footer, Layout
│   ├── common/            # SearchBar, FilterChips, Loader, ErrorMessage, FavoriteButton, ...
│   ├── agents/            # AgentCard, AbilityTabs
│   ├── weapons/           # WeaponCard, StatBar, DamageTable
│   └── maps/              # MapCard, MinimapWithCallouts
├── pages/                 # one component per route
├── App.jsx                # route definitions
└── main.jsx               # entry point + providers
```

## Running locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Vite** (build command `npm run build`, output `dist`). Click **Deploy**.

`vercel.json` rewrites every path to `index.html`, so refreshing a page like `/agents/123` works.

## API endpoints used

| Endpoint | Used for |
|---|---|
| `GET /v1/agents?isPlayableCharacter=true` | Agents list, home page |
| `GET /v1/agents/{uuid}` | Agent detail |
| `GET /v1/weapons` | Weapons list, related weapons, compare |
| `GET /v1/weapons/{uuid}` | Weapon detail |
| `GET /v1/maps`, `GET /v1/maps/{uuid}` | Maps list and detail |
| `GET /v1/competitivetiers` | Ranks page |

---
Fan project. Not affiliated with or endorsed by Riot Games.