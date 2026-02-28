import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-2">Not found</h1>
      <p className="text-zinc-400 mb-6">That challenge doesn’t exist.</p>
      <Link
        href="/"
        className="text-sky-400 hover:text-sky-300 hover:underline"
      >
        ← Back to One Second Club
      </Link>
    </div>
  );
}
