export type Song = {
  id: string;
  youtubeId: string;
  name: string;
  listenUrl: string;
  /** Normalized answer for guess comparison (edit to match the real song) */
  answer: string;
};

export const songs: Song[] = [
  { id: "1", youtubeId: "dQw4w9WgXcQ", name: "Song 1", listenUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1", answer: "never gonna give you up" },
  { id: "2", youtubeId: "iBkzrCxLoOM", name: "Song 2", listenUrl: "https://www.youtube.com/watch?v=iBkzrCxLoOM&list=RDiBkzrCxLoOM&start_radio=1", answer: "set me" },
  { id: "3", youtubeId: "ccMYgiSC_eQ", name: "Song 3", listenUrl: "https://www.youtube.com/watch?v=ccMYgiSC_eQ&list=RDccMYgiSC_eQ&start_radio=1", answer: "set me" },
  { id: "4", youtubeId: "Dtkyam4CRtM", name: "Song 4", listenUrl: "https://www.youtube.com/watch?v=Dtkyam4CRtM&list=RDDtkyam4CRtM&start_radio=1", answer: "set me" },
  { id: "5", youtubeId: "5VmORkY7390", name: "Song 5", listenUrl: "https://www.youtube.com/watch?v=5VmORkY7390&list=RD5VmORkY7390&start_radio=1", answer: "set me" },
  { id: "6", youtubeId: "z4nhDtkzhRg", name: "Song 6", listenUrl: "https://www.youtube.com/watch?v=z4nhDtkzhRg&list=RDz4nhDtkzhRg&start_radio=1", answer: "set me" },
  { id: "7", youtubeId: "ZyhrYis509A", name: "Song 7", listenUrl: "https://www.youtube.com/watch?v=ZyhrYis509A&list=RDZyhrYis509A&start_radio=1", answer: "set me" },
  { id: "8", youtubeId: "kXYiU_JCYtU", name: "Song 8", listenUrl: "https://www.youtube.com/watch?v=kXYiU_JCYtU&list=RDkXYiU_JCYtU&start_radio=1", answer: "set me" },
];

export function getSongById(id: string): Song | undefined {
  return songs.find((s) => s.id === id);
}
