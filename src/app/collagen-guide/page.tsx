import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CollagenCycle } from "@/components/CollagenCycle";
import { Myths } from "@/components/Myths";
import { Research } from "@/components/Research";
import { getCycle, getGuide, getHome, getMyths, getQuickAnswers } from "@/lib/content";
import { QuickAnswers } from "@/components/QuickAnswers";
import { article, breadcrumbs, CONTENT_UPDATED, faqPage, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Collagen guide: types, how much to take and what the research says",
  description:
    "What collagen is, what hydrolysed means, bovine or marine, types I and III, how much to take a day and what published trials found. Halal collagen explained.",
  path: "/collagen-guide",
});

export default async function GuidePage() {
  const [guide, home, cycle, myths, answers] = await Promise.all([getGuide(), getHome(), getCycle(), getMyths(), getQuickAnswers()]);

  return (
    <>
      <JsonLd
        data={[
          article({
            headline: "The collagen guide",
            description: guide.intro,
            path: "/collagen-guide",
            image: guide.sections[0].image,
            published: "2026-11-22",
            modified: CONTENT_UPDATED,
          }),
          faqPage(answers),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "The collagen guide", path: "/collagen-guide" },
          ]),
        ]}
      />
      <section className="bg-cream">
        <div className="wrap py-14 md:py-20">
          <h1 className="text-[56px] md:text-[88px]">{guide.heading}</h1>
          <p className="mt-5 max-w-[52ch] text-lg text-muted">{guide.intro}</p>
          <nav aria-label="In this guide" className="mt-8 flex flex-wrap gap-2">
            {guide.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-[2px] border border-brass/60 px-4 py-2 text-sm text-green hover:border-green">
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <QuickAnswers items={answers} />

      <div className="wrap border-t border-brass/40 py-6 md:py-12">
        {guide.sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="grid scroll-mt-24 items-center gap-8 border-b border-brass/40 py-12 last:border-0 md:grid-cols-2 md:gap-16 md:py-16"
          >
            <div className={`relative aspect-[4/5] overflow-hidden arch bg-stone md:aspect-[5/4] ${i % 2 ? "md:order-2" : ""}`}>
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-[38px] md:text-[52px]">{s.title}</h2>
              <div className="mt-5 max-w-[58ch] space-y-4 text-lg text-muted">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <CollagenCycle {...cycle} />

      <Research {...home.research} />

      <Myths {...myths} />

      <section className="wrap py-20 text-center md:py-24">
        <h2 className="text-[48px] md:text-[64px]">Ready to start?</h2>
        <Link href="/products/collagen" className="btn btn-primary mt-8">
          Shop collagen
        </Link>
      </section>
    </>
  );
}
