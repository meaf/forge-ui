# forge-ui

Personal portfolio site for [vakhovych.dev](https://vakhovych.dev). Built with Astro 4 + Tailwind CSS. Static output, no SSR.

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
npm install
```

Create a `.env` file:
```
PUBLIC_API_BASE_URL=http://localhost:8080
```

> The `PUBLIC_API_BASE_URL` points to [forge-gateway](https://github.com/vakhovych/forge-gateway), which must be running locally for the `/lab` page to work.

## Commands

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start dev server at localhost:4321 |
| `npm run build`   | Build static output to `./dist`    |
| `npm run preview` | Preview the built output           |

## Stack

- [Astro 4](https://astro.build) — static site framework
- [Tailwind CSS](https://tailwindcss.com) — utility-first styling
- Vanilla JS for interactive islands
