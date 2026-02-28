export type Challenge = {
  id: string;
  youtubeId: string;
  start: number;
  answer: string;
  revealTitle: string;
  revealArtist?: string;
  listenUrl: string;
};

// TODO: tune start times; set real revealTitle/revealArtist/answer per track
export const challenges: Challenge[] = [
  {
    id: "1",
    youtubeId: "dQw4w9WgXcQ",
    start: 30.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "2",
    youtubeId: "iBkzrCxLoOM",
    start: 45.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=iBkzrCxLoOM",
  },
  {
    id: "3",
    youtubeId: "ccMYgiSC_eQ",
    start: 30.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=ccMYgiSC_eQ",
  },
  {
    id: "4",
    youtubeId: "Dtkyam4CRtM",
    start: 45.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=Dtkyam4CRtM",
  },
  {
    id: "5",
    youtubeId: "5VmORkY7390",
    start: 30.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=5VmORkY7390",
  },
  {
    id: "6",
    youtubeId: "z4nhDtkzhRg",
    start: 45.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=z4nhDtkzhRg",
  },
  {
    id: "7",
    youtubeId: "ZyhrYis509A",
    start: 30.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=ZyhrYis509A",
  },
  {
    id: "8",
    youtubeId: "kXYiU_JCYtU",
    start: 45.0, // TODO: tune start
    answer: "(set me)",
    revealTitle: "(set me)",
    revealArtist: "(set me)",
    listenUrl: "https://www.youtube.com/watch?v=kXYiU_JCYtU",
  },
];

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id);
}
