"use client";

import { useEffect, useRef, useState } from "react";
import type { Song } from "@/lib/songs";
import { normalize } from "@/lib/normalize";
import { loadYouTubeAPI, createPlayer } from "@/lib/youtube";

const MAX_PLAYS = 3;
const MAX_ATTEMPTS = 3;

function isCorrect(guess: string, answer: string): boolean {
  const g = normalize(guess);
  const a = normalize(answer);
  if (!a.length) return false;
  if (g === a) return true;
  if (g.includes(a)) return true;
  if (a.includes(g)) return true;
  return false;
}

type Props = { song: Song; startTime: number };

export function PlayPage({ song, startTime }: Props) {
  const [playsLeft, setPlaysLeft] = useState(MAX_PLAYS);
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [isRevealed, setIsRevealed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guess, setGuess] = useState("");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    setError(null);

    const init = () => {
      if (cancelled) return;
      loadYouTubeAPI()
        .then((YT) => createPlayer(YT, { videoId: song.youtubeId, containerElement: el }))
        .then((player) => {
          if (!cancelled) {
            playerRef.current = player;
            setReady(true);
          }
        })
        .catch((err) => {
          if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load player");
        });
    };

    if (typeof window !== "undefined") {
      const t = setTimeout(init, 0);
      return () => {
        cancelled = true;
        clearTimeout(t);
        if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
        playerRef.current = null;
        el.innerHTML = "";
      };
    }
  }, [song.id, song.youtubeId]);

  function playOneSecond() {
    if (playsLeft <= 0 || isPlaying || !ready) return;
    const p = playerRef.current;
    if (!p) return;
    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
      playTimeoutRef.current = null;
    }

    setIsPlaying(true);
    p.seekTo(startTime, true);
    p.playVideo();

    const stopAt = Date.now() + 1100;
    const stopWhenDone = () => {
      if (Date.now() >= stopAt) {
        p.pauseVideo();
        setIsPlaying(false);
        setPlaysLeft((prev) => Math.max(0, prev - 1));
        if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
        playTimeoutRef.current = null;
        return;
      }
      playTimeoutRef.current = setTimeout(stopWhenDone, 50) as ReturnType<typeof setTimeout>;
    };
    playTimeoutRef.current = setTimeout(stopWhenDone, 1050) as ReturnType<typeof setTimeout>;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    if (isRevealed) return;

    if (isCorrect(guess, song.answer)) {
      setIsRevealed(true);
      setFeedback("unfortunately… you got it");
      return;
    }

    const next = attemptsLeft - 1;
    setAttemptsLeft(next);
    setFeedback("no ❤️");
    if (next <= 0) {
      setIsRevealed(true);
      setFeedback("the second has passed. here's the truth.");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <div
        ref={containerRef}
        className="absolute overflow-hidden"
        style={{ left: -9999, top: 0, width: 320, height: 180 }}
        aria-hidden
      />

      <header className="max-w-xl mx-auto mb-8">
        <a href="/" className="text-zinc-400 hover:text-zinc-200 text-sm mb-4 inline-block">
          ← One Second Club
        </a>
        <h1 className="text-2xl font-bold">One second</h1>
      </header>

      <main className="max-w-xl mx-auto space-y-6">
        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            type="button"
            onClick={playOneSecond}
            disabled={playsLeft <= 0 || isPlaying || !ready}
            className="px-8 py-4 rounded-xl bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {!ready ? "Loading…" : isPlaying ? "— playing —" : "Play 1 second"}
          </button>
          <span className="text-zinc-400 text-sm">Plays left: {playsLeft}</span>
        </div>

        {!isRevealed && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Your guess…"
              className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none"
              autoComplete="off"
            />
            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={attemptsLeft <= 0}
                className="px-5 py-2 rounded-lg bg-zinc-600 hover:bg-zinc-500 disabled:opacity-50 font-medium"
              >
                Submit
              </button>
              <span className="text-zinc-400 text-sm">Attempts left: {attemptsLeft}</span>
            </div>
          </form>
        )}

        {feedback && (
          <p className={feedback.includes("no ❤️") ? "text-red-400/90" : "text-zinc-300"}>
            {feedback}
          </p>
        )}

        {isRevealed && (
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-5 space-y-2">
            <p className="font-medium text-zinc-100">{song.answer}</p>
            <a
              href={song.listenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sky-400 hover:underline"
            >
              Listen on YouTube →
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
