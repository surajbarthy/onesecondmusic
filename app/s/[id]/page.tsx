"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { getSongById } from "@/lib/songs";

export default function ShareLinkPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];
  const song = id ? getSongById(id) : undefined;
  const [time, setTime] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "ok" | "fail">("idle");

  if (!song) notFound();

  function copyShareLink() {
    if (!song) return;
    const t = parseFloat(time);
    if (Number.isNaN(t) || t < 0) {
      setCopyStatus("fail");
      setTimeout(() => setCopyStatus("idle"), 2000);
      return;
    }
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/p/${song.id}?t=${Math.floor(t)}`;
    navigator.clipboard
      .writeText(url)
      .then(() => setCopyStatus("ok"))
      .catch(() => setCopyStatus("fail"));
    setTimeout(() => setCopyStatus("idle"), 2000);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <header className="max-w-xl mx-auto mb-8">
        <Link
          href="/"
          className="text-zinc-400 hover:text-zinc-200 text-sm mb-4 inline-block"
        >
          ← One Second Club
        </Link>
        <h1 className="text-2xl font-bold">{song.name}</h1>
      </header>

      <main className="max-w-xl mx-auto space-y-6">
        <div>
          <label htmlFor="time" className="block text-sm text-zinc-400 mb-2">
            Start time (seconds) — required for share link
          </label>
          <input
            id="time"
            type="number"
            min="0"
            step="0.1"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="e.g. 30 or 42.5"
            className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={copyShareLink}
          className="px-5 py-3 rounded-lg bg-zinc-600 hover:bg-zinc-500 font-medium"
        >
          {copyStatus === "ok" ? "Copied!" : copyStatus === "fail" ? "Enter a valid time" : "Copy share link"}
        </button>
        <p className="text-zinc-400 text-sm">
          <a
            href={
              time && !Number.isNaN(parseFloat(time)) && parseFloat(time) >= 0
                ? `${song.listenUrl}&t=${Math.floor(parseFloat(time))}`
                : song.listenUrl
            }
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:underline"
          >
            Open in YouTube →
          </a>
        </p>
      </main>
    </div>
  );
}
