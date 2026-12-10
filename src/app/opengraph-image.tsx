import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Patrick Bahati, Data Scientist";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    eyebrow: "Portfolio",
    title: "I turn data into decisions",
    subtitle: "Machine learning, deep learning and generative AI: from catching card fraud in seconds to spotting machine faults early.",
  });
}
