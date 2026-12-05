import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import { getCompany } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our story",
  description: "Why UMMA makes simple, single-ingredient nutrition with halal you can check for yourself.",
  path: "/our-story",
  image: media.familyBreakfast,
});

const promises = [
  {
    title: "Halal you can check",
    body: "Every halal claim we make is backed by a certificate. Its issuer, number and expiry are published on this site, so you can check them with the certifying body yourself.",
    link: { href: "#halal", label: "See certificate details" },
  },
  {
    title: "Nothing hidden in the tub",
    body: "Our collagen is one ingredient: hydrolysed collagen peptides. No flavour, no added sugar, no fillers. The label tells you everything that is inside.",
  },
  {
    title: "Honest about what it does",
    body: "Collagen is a food, not a medicine. We share what published studies found, in plain words, and we say where the evidence stops.",
    link: { href: "/collagen-guide#research", label: "Read the studies" },
  },
  {
    title: "Made for everyday life",
    body: "One scoop in morning chai, an afternoon coffee or a post-workout shake. For men and women, at every stage of an active life.",
  },
];

export default async function OurStoryPage() {
  const company = await getCompany();
  return (
    <>
      <section className="wrap grid gap-10 py-14 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-7">
          <h1 className="text-[56px] leading-[1.02] md:text-[96px]">Our story</h1>
          <p className="mt-6 max-w-[46ch] text-xl text-muted">
            Umma means community. We make simple, everyday nutrition for the whole family, and we show you why you can
            trust it.
          </p>
        </div>
      </section>

      <section className="wrap">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-panel)] bg-stone md:aspect-[21/9]">
          <Image
            src={media.familyBreakfast}
            alt="A family laughing over chai at the breakfast table"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <h2 className="text-[44px] md:text-[64px]">What we promise</h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {promises.map((p) => (
            <div key={p.title} className="border-t border-brass/40 pt-6">
              <h3 className="text-[30px] leading-tight">{p.title}</h3>
              <p className="mt-3 text-lg text-muted">{p.body}</p>
              {p.link && (
                <Link href={p.link.href} className="link mt-3 inline-block text-[15px] text-brass-ink">
                  {p.link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <h2 className="text-[36px] md:col-span-5 md:text-[48px]">Who we are</h2>
          <div className="space-y-4 text-lg text-muted md:col-span-7">
            <p>UMMA Supplements is marketed by {company.marketedBy}.</p>
            <p>
              Questions about an order, an ingredient or a certificate go straight to us, on{" "}
              <a href={`https://wa.me/${company.whatsapp}`} className="link text-ink" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              or at{" "}
              <a href={`mailto:${company.email}`} className="link break-all text-ink">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
