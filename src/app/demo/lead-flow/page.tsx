import type { Metadata } from "next";

import { LeadFlowVideo } from "@/Components/LandingPage/LeadFlow/LeadFlowVideo";
import { en } from "@/dictionaries/en";
import { uk } from "@/dictionaries/uk";

// Recording stage for the lead-flow video (1920x1080). Not for visitors.
export const metadata: Metadata = {
  title: "Lead flow",
  robots: { index: false, follow: false },
};

export default async function LeadFlowDemo({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; play?: string }>;
}) {
  const { lang, play } = await searchParams;
  const dict = lang === "en" ? en : uk;

  return (
    <LeadFlowVideo
      dict={dict.leadFlow}
      video={dict.video}
      autoplay={play === "1"}
    />
  );
}
