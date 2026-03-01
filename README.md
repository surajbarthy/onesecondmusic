# One Second Club

Five songs. Pick one, set a start time (seconds), copy the YouTube link. Share it—opens on YouTube at that second.

No API, no backend. Just the links.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Flow

- **Home (`/`)** — List of 5 songs. Click one.
- **Song page (`/s/1` … `/s/5`)** — Enter start time (optional), click “Copy YouTube link”. Link is the YouTube URL with `&t=30` (or whatever you entered). “Open in YouTube” opens it in a new tab.

## Edit the 5 videos

Edit `lib/songs.ts`: change `youtubeId`, `name`, and `listenUrl` for each song.
