# Hanzi Practice

A small, private-first web app for family Chinese writing practice. Type Chinese text and the app displays tone-marked pinyin above each Hanzi in an iPad-friendly practice grid.

## Live site

Deployed on Cloudflare Pages: [https://pinyin-pal.pages.dev](https://pinyin-pal.pages.dev)

## Features

- Tone-marked pinyin generated locally in the browser
- Chinese IME-friendly input (temporary composition text is not displayed)
- Large Hanzi and grid-aligned practice cells for iPad
- Read-aloud control using the browser's built-in speech synthesis
- No accounts, analytics, server-side storage, or personal data collection

## Development

Requirements: Node.js 20 or later.

```sh
npm install
npm run dev
```

Run checks:

```sh
npm test
npm run build
```

## Deploy

The project uses Cloudflare Pages. Authenticate Wrangler with the intended Cloudflare account, then run:

```sh
npm run deploy
```

This builds the app and publishes it to the `pinyin-pal` Pages project on the `main` branch.

## Privacy

The app processes typed text only in the current browser session. Nothing is sent to an application server or stored by the app.
