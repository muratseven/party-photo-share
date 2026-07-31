# Party Photos

🇹🇷 [Türkçe](README.tr.md) &nbsp;|&nbsp; 🇬🇧 English

A simple photo-sharing wall for parties and events. Guests scan a QR code, open a web page on their phone, and upload photos straight from the event — everyone sees the shared gallery update live.

## Who is this for

Anyone hosting an event (wedding, birthday, party) who wants a lightweight, no-app-install way for guests to share photos in one place, without relying on a single person's phone or a group chat.

## How it works

- **Guests** open the site, upload photos (optionally with a short caption), and see the live gallery grow.
- **Photos are stored on [Cloudinary](https://cloudinary.com)**, not on the server itself — this keeps them safe across redeploys and gives free image optimization (thumbnails, format conversion) out of the box.
- **The admin** (event host) can log into `/admin` with a secret key to review the gallery and remove inappropriate photos. Removal is a *soft delete* — photos are moved to an archive folder in Cloudinary, not permanently destroyed.

## Admin panel (`/admin`)

- Log in with the `ADMIN_SECRET` value (entered once, checked against the server).
- View every uploaded photo in one place, including captions.
- Remove a photo from the public gallery — it's archived in Cloudinary rather than deleted outright, so it can still be recovered manually if needed.

## Auth & credentials

No credentials are hardcoded anywhere in this repository — everything is read from environment variables at runtime. To run your own copy:

1. Copy `.env.example` to `.env` and fill in the values:
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from your [Cloudinary console](https://cloudinary.com/console).
   - `ADMIN_SECRET` — any secret string of your choice; it protects `/admin`.
2. Never commit `.env` — it's already listed in `.gitignore`.

## QR code for guests

Once deployed on Vercel, turn the site's URL into a QR code (any free QR generator works) and print it on a table card or sign. Guests scan it with their phone camera and land straight on the upload page — no app, no typing a URL.

## Tech stack

Node.js, Express, Cloudinary (storage + image delivery). Deployed on [Vercel](https://vercel.com).

## Local development

```bash
npm install
npm run dev
```
