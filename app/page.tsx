import Link from "next/link";
import { songs } from "@/lib/songs";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          One Second Club
        </h1>
        <p className="text-zinc-400 mt-2">
          Pick a song, set a time, copy the YouTube link.
        </p>
      </header>

      <main className="max-w-xl mx-auto">
        <ul className="space-y-3">
          {songs.map((song) => (
            <li key={song.id}>
              <Link
                href={`/s/${song.id}`}
                className="block rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-4 hover:border-zinc-500 hover:bg-zinc-800/80 transition-colors font-medium"
              >
                {song.name}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
