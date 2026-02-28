"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Challenge } from "@/lib/challenges";
import { normalize } from "@/lib/normalize";
import { loadYouTubeAPI, createPlayer } from "@/lib/youtube";

const MAX_PLAYS = 3;
const MAX_ATTEMPTS = 3;

function isCorrect(guess: string, answer: string): boolean {
  const g = normalize(guess);
  const a = normalize(answer);
  if (g === a) return true;
  if (a.length > 0 && g.includes(a)) return true;
  if (g.length > 0 && a.includes(g)) return true;
  return false;
}

type Props = { challenge: Challenge };

export function ChallengePage({ challenge }: Props) {
  const [playsLeft, setPlaysLeft] = useState(MAX_PLAYS);
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [isRevealed, setIsRevealed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guess, setGuess] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "ok" | "fail">("idle");

  const playerRef = useRef<YT.Player | null>(null);
  const playTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const containerId = `yt-player-${challenge.id}`;

  useEffect(() => {
    let cancelled = false;
    loadYouTubeAPI()
      .then((YT) =>
        createPlayer(YT, {
          videoId: challenge.youtubeId,
          containerId,
        })
      )
      .then((player) => {
        if (!cancelled) playerRef.current = player;
      })
      .catch(console.error);

    return () => {
      cancelled = true;
      if (playTimeoutRef.current) clearTimeout(playTimeoutRef.current);
      playerRef.current = null;
    };
  }, [challenge.youtubeId, containerId]);

  function playOneSecond() {
    if (playsLeft <= 0 || isPlaying) return;
    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
      playTimeoutRef.current = null;
    }
    const p = playerRef.current;
    if (!p) return;

    p.seekTo(challenge.start, true);
    p.playVideo();
    setIsPlaying(true);

    playTimeoutRef.current = setTimeout(() => {
      p.pauseVideo();
      setIsPlaying(false);
      setPlaysLeft((prev) => Math.max(0, prev - 1));
      playTimeoutRef.current = null;
    }, 1000);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    if (isRevealed) return;

    if (isCorrect(guess, challenge.answer)) {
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

  function copyShareLink() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    navigator.clipboard
      .writeText(url)
      .then(() => setCopyStatus("ok"))
      .catch(() => setCopyStatus("fail"));
    setTimeout(() => setCopyStatus("idle"), 2000);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      {/* Hidden YouTube player — offscreen, 1px */}
      <div
        id={containerId}
        className="absolute w-px h-px left-[-9999px] overflow-hidden"
        aria-hidden
      />

      <header className="max-w-xl mx-auto mb-8">
        <Link
          href="/"
          className="text-zinc-400 hover:text-zinc-200 text-sm mb-4 inline-block"
        >
          ← One Second Club
        </Link>
        <h1 className="text-2xl font-bold">Second #{challenge.id}</h1>
      </header>

      <main className="max-w-xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            type="button"
            onClick={playOneSecond}
            disabled={playsLeft <= 0 || isPlaying}
            className="px-8 py-4 rounded-xl bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
          >
            {isPlaying ? "— playing —" : "Play 1 second"}
          </button>
          <span className="text-zinc-400 text-sm">
            Plays left: {playsLeft}
          </span>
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
                className="px-5 py-2 rounded-lg bg-zinc-600 hover:bg-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Submit
              </button>
              <span className="text-zinc-400 text-sm">
                Attempts left: {attemptsLeft}
              </span>
            </div>
          </form>
        )}

        {feedback && (
          <p
            className={
              feedback.includes("no ❤️")
                ? "text-red-400/90"
                : "text-zinc-300"
            }
          >
            {feedback}
          </p>
        )}

        {isRevealed && (
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-5 space-y-2">
            <p className="font-medium text-zinc-100">
              {challenge.revealTitle}
              {challenge.revealArtist && (
                <span className="text-zinc-400 font-normal">
                  {" "}
                  — {challenge.revealArtist}
                </span>
              )}
            </p>
            <a
              href={challenge.listenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-sky-400 hover:text-sky-300 hover:underline"
            >
              Listen on YouTube →
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={copyShareLink}
          className="text-sm text-zinc-400 hover:text-zinc-300"
        >
          {copyStatus === "ok"
            ? "Copied!"
            : copyStatus === "fail"
              ? "Copy failed"
              : "Copy share link"}
        </button>
      </main>
    </div>
  );
}
