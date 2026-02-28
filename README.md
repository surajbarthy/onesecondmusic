# One Second Club

A scrappy prototype: guess the song from exactly 1 second of audio. Eight challenges, three plays and three guesses each. No backend.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- **Home:** `/` — list of 8 challenges (cards link to `/p/1` … `/p/8`).
- **Challenge:** `/p/[id]` — play 1 second (max 3 plays), guess (max 3 attempts), get feedback and optional “Listen on YouTube” link.

## Tech

- Next.js 14 (App Router)
- Tailwind CSS
- YouTube IFrame API (invisible player, audio only)
- No database or backend

## Tuning

- Edit `lib/challenges.ts` to set real `start` (seconds), `answer`, `revealTitle`, and `revealArtist` for each track.
