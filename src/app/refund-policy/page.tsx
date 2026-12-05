import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { legalPages } from "@/content/legal";

const page = legalPages.find((p) => p.slug === "refund-policy")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/refund-policy" },
};

export default function Page() {
  return <LegalArticle page={page} />;
}
