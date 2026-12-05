import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/content/legal";
import { getCompany } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact and grievances",
  description: "Contact UMMA Supplements by WhatsApp, phone or email, and reach our grievance officer.",
  alternates: { canonical: "/contact" },
};

const TBC = "To be confirmed";

export default async function ContactPage() {
  const company = await getCompany();
  const g = business.grievanceOfficer;
  const rows: [string, React.ReactNode][] = [
    ["Business", business.legalName],
    ["Address", business.address],
    ["GSTIN", business.gstin || <span className="italic text-muted">{TBC}</span>],
    [
      "WhatsApp",
      <a key="w" href={`https://wa.me/${company.whatsapp}`} className="link" target="_blank" rel="noopener noreferrer">
        Message us
      </a>,
    ],
    ["Phone", <a key="p" href={`tel:${company.phone.replace(/\s/g, "")}`} className="link">{company.phone}</a>],
    ["Email", <a key="e" href={`mailto:${company.email}`} className="link break-all">{company.email}</a>],
  ];
  return (
    <section className="wrap grid gap-12 py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-5">
        <h1 className="text-[48px] leading-[1.05] md:text-[72px]">Contact us</h1>
        <p className="mt-5 max-w-[40ch] text-lg text-muted">
          For orders, ingredients or certificates, WhatsApp is the quickest way to reach us. Common questions are answered on
          our{" "}
          <Link href="/help" className="link text-ink">
            help page
          </Link>
          .
        </p>
      </div>
      <div className="md:col-span-7">
        <dl>
          {rows.map(([t, d]) => (
            <div key={t} className="flex justify-between gap-6 border-t border-brass/40 py-3.5">
              <dt className="text-muted">{t}</dt>
              <dd className="text-right">{d}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-14 text-[32px]">Grievance officer</h2>
        <p className="mt-3 text-muted">
          Under the Consumer Protection (E-Commerce) Rules, 2020 and the Digital Personal Data Protection Act, 2023, you can
          raise a complaint with our grievance officer. We acknowledge complaints within 48 hours and resolve them within one
          month of receipt.
        </p>
        <dl className="mt-5">
          {[
            ["Name", g.name || <span key="n" className="italic text-muted">{TBC}</span>],
            ["Email", <a key="ge" href={`mailto:${g.email}`} className="link break-all">{g.email}</a>],
            ["Phone", g.phone],
          ].map(([t, d]) => (
            <div key={t as string} className="flex justify-between gap-6 border-t border-brass/40 py-3.5">
              <dt className="text-muted">{t}</dt>
              <dd className="text-right">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
