import Link from "next/link";
import type { LegalPage } from "@/content/legal";
import { business, legalPages } from "@/content/legal";

const TBC = "To be confirmed";

/* Shared layout for the policy pages, with the grievance officer at the foot of each. */
export function LegalArticle({ page }: { page: LegalPage }) {
  const g = business.grievanceOfficer;
  return (
    <article className="wrap grid gap-12 py-14 md:grid-cols-12 md:py-20">
      <aside className="md:col-span-3">
        <nav aria-label="Policies" className="md:sticky md:top-28">
          <p className="text-[13px] text-brass-ink">Policies</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {legalPages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  aria-current={p.slug === page.slug ? "page" : undefined}
                  className={p.slug === page.slug ? "text-green underline decoration-brass underline-offset-4" : "text-muted hover:text-ink"}
                >
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-muted hover:text-ink">
                Contact and grievances
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      <div className="max-w-[68ch] md:col-span-8">
        <h1 className="text-[48px] leading-[1.05] md:text-[72px]">{page.title}</h1>
        <p className="mt-3 text-[14px] text-muted">Last updated {business.updated}</p>
        <p className="mt-8 text-lg">{page.intro}</p>

        {page.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-[30px] leading-tight">{s.h}</h2>
            {s.body.map((b, i) =>
              typeof b === "string" ? (
                <p key={i} className="mt-3 text-muted">
                  {b}
                </p>
              ) : (
                <ul key={i} className="mt-3 space-y-2 text-muted">
                  {b.list.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span className="mt-[12px] h-px w-4 shrink-0 bg-brass" aria-hidden="true" />
                      {li}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}

        <section className="mt-12 rounded-[var(--radius-panel)] border border-brass/40 bg-paper p-6">
          <h2 className="text-[26px]">Grievance officer</h2>
          <dl className="mt-3 space-y-1 text-[15px]">
            <div className="flex gap-3">
              <dt className="w-20 text-muted">Name</dt>
              <dd className={g.name ? "" : "italic text-muted"}>{g.name || TBC}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 text-muted">Email</dt>
              <dd className="break-all">
                <a href={`mailto:${g.email}`} className="link">
                  {g.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 text-muted">Phone</dt>
              <dd>{g.phone}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[14px] text-muted">
            We acknowledge complaints within 48 hours and resolve them within one month of receipt.
          </p>
        </section>
      </div>
    </article>
  );
}
