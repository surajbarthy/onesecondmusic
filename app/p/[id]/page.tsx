import { notFound } from "next/navigation";
import { getSongById } from "@/lib/songs";
import { PlayPage } from "./PlayPage";

type Props = {
  params: { id: string };
  searchParams: { t?: string };
};

export default function Page({ params, searchParams }: Props) {
  const { id } = params;
  const { t } = searchParams;
  const song = getSongById(id);

  if (!song) notFound();

  const startTime = t != null ? parseFloat(t) : NaN;
  if (Number.isNaN(startTime) || startTime < 0) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6">
        <p className="text-zinc-400">No start time in link. Use a share link with ?t=30 (seconds).</p>
        <a href="/" className="text-sky-400 hover:underline mt-4">← Back</a>
      </div>
    );
  }

  return <PlayPage song={song} startTime={startTime} />;
}
