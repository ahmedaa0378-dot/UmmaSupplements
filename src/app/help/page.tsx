import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { policy } from "@/content/legal";
import { getCompany, getHome } from "@/lib/content";
import { faqPage, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Help: delivery, payment and returns",
  description: "Delivery across India, cash on delivery, returns and refunds, and how to reach UMMA Supplements on WhatsApp, phone or email.",
  path: "/help",
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const topics = [
  {
    title: "Delivery",
    body: `We deliver across India. Orders ship within ${policy.dispatchDays} working days and usually arrive ${policy.deliveryDays} working days later. Shipping is free on orders of ${inr(policy.freeShippingAbove)} or more, and ${inr(policy.shippingFee)} below that.`,
    link: { href: "/shipping-policy", label: "Shipping policy" },
  },
  {
    title: "Payment",
    body: `Pay by UPI, card, net banking or wallet. Cash on delivery is available on eligible pincodes for orders up to ${inr(policy.codLimit)}, with a ${inr(policy.codFee)} fee.`,
    link: { href: "/terms", label: "Terms and conditions" },
  },
  {
    title: "Returns and refunds",
    body: `Cancel free before your order ships. Unopened products can be returned within ${policy.returnWindowDays} days. If something arrives damaged or wrong, tell us within ${policy.damageReportHours} hours and we will put it right.`,
    link: { href: "/refund-policy", label: "Cancellation, returns and refunds" },
  },
];

export default async function HelpPage() {
  const [home, company] = await Promise.all([getHome(), getCompany()]);
  const contact = [
    { label: "WhatsApp", value: "Message us", href: `https://wa.me/${company.whatsapp}` },
    { label: "Phone", value: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}` },
    { label: "Email", value: company.email, href: `mailto:${company.email}` },
  ];
  return (
    <>
      <section className="wrap py-14 md:py-20">
        <h1 className="text-[56px] md:text-[88px]">Help</h1>
        <p className="mt-4 max-w-[48ch] text-lg text-muted">Delivery, payment, returns and the quickest ways to reach us.</p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {contact.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.label === "WhatsApp" ? "_blank" : undefined}
              rel={c.label === "WhatsApp" ? "noopener noreferrer" : undefined}
              className="rounded-[var(--radius-panel)] border border-brass/40 bg-paper p-6 hover:border-green"
            >
              <span className="text-[14px] text-brass-ink">{c.label}</span>
              <span className="display mt-2 block break-all text-[26px] leading-tight">{c.value}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-10 pb-16 md:grid-cols-3">
        {topics.map((t) => (
          <div key={t.title} className="border-t border-brass/40 pt-6">
            <h2 className="text-[30px]">{t.title}</h2>
            <p className="mt-3 text-muted">{t.body}</p>
            <Link href={t.link.href} className="link mt-3 inline-block text-[15px] text-brass-ink">
              {t.link.label}
            </Link>
          </div>
        ))}
      </section>

      <JsonLd data={faqPage(home.faq)} />
      <section className="wrap pb-24">
        <h2 className="mb-8 text-[44px] md:text-[56px]">Questions</h2>
        <Faq items={home.faq} />
      </section>
    </>
  );
}
