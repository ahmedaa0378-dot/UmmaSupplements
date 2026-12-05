import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { legalPages } from "@/content/legal";

const page = legalPages.find((p) => p.slug === "privacy")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalArticle page={page} />;
}
