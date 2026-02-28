"use client";

import { useParams, notFound } from "next/navigation";
import { ChallengePage } from "./ChallengePage";
import { getChallengeById } from "@/lib/challenges";

export default function Page() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];
  const challenge = id ? getChallengeById(id) : undefined;

  if (!challenge) notFound();

  return <ChallengePage challenge={challenge} />;
}
