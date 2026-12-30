import type { Metadata } from "next";
import { dictionaries } from "@/lib/i18n";
import { currentLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  return { title: dictionaries[await currentLang()].trainingSiteName, robots: { index: false } };
}

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
