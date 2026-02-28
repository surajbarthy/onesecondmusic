import Link from "next/link";
import { challenges } from "@/lib/challenges";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-10">
      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          One Second Club
        </h1>
        <p className="text-zinc-400 mt-2">
          One second of a song. Three plays. Three guesses. Go.
        </p>
      </header>

      <main className="max-w-2xl mx-auto">
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {challenges.map((c) => (
            <li key={c.id}>
              <Link
                href={`/p/${c.id}`}
                className="block rounded-xl border border-zinc-700 bg-zinc-900/80 p-5 text-center hover:border-zinc-500 hover:bg-zinc-800/80 transition-colors"
              >
                <span className="font-medium">Second #{c.id}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
