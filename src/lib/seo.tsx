import type { Metadata } from "next";
import { business, policy } from "@/content/legal";
import type { Product } from "@/content/site";
import { company, products } from "@/content/site";

/* One place for search and AI-answer settings: site address, structured data builders. */
export const SITE = "https://ummasupplements.com";
export const BRAND = "UMMA Supplements";
/* Until launch, offers are marked pre-order so search engines do not show stale prices as in stock. */
export const LAUNCHED = false;
/* Vercel sets VERCEL_ENV. Anything but production stays out of search engines. */
export const INDEXABLE = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
/* The date content last changed, for the sitemap. Update when copy changes. */
export const CONTENT_UPDATED = "2026-12-05";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE}${path}`);

/* Page metadata with canonical link and share card. */
export function pageMeta({
  title,
  description,
  path,
  image,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: BRAND,
      locale: "en_IN",
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

/* Renders one JSON-LD block, escaped as the Next.js guide recommends. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organization = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: BRAND,
  legalName: business.legalName,
  url: SITE,
  logo: abs("/img/umma-logo.svg"),
  description:
    "UMMA Supplements makes single-ingredient halal collagen and everyday nutrition for men and women in India, with halal certificates you can check.",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", postalCode: "500059", addressRegion: "Telangana", addressCountry: "IN" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: company.phone.replace(/\s/g, ""),
      email: company.email,
      areaServed: "IN",
      availableLanguage: ["en"],
    },
  ],
  // Social profiles go here once they exist, e.g. "https://www.instagram.com/…"
  sameAs: [] as string[],
});

export const website = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: BRAND,
  url: SITE,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE}/#organization` },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const article = (a: { headline: string; description: string; path: string; image: string; published: string; modified: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.headline,
  description: a.description,
  image: [abs(a.image)],
  datePublished: a.published,
  dateModified: a.modified,
  mainEntityOfPage: abs(a.path),
  inLanguage: "en-IN",
  author: { "@id": `${SITE}/#organization` },
  publisher: { "@id": `${SITE}/#organization` },
});

const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: policy.returnWindowDays,
  returnMethod: "https://schema.org/ReturnByMail",
};

const shipping = (price: number) => ({
  "@type": "OfferShippingDetails",
  shippingRate: {
    "@type": "MonetaryAmount",
    value: price >= policy.freeShippingAbove ? 0 : policy.shippingFee,
    currency: "INR",
  },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 3, maxValue: 7, unitCode: "DAY" },
  },
});

export const productLd = (p: Product) => {
  const images = Array.from(new Set([p.image, ...p.gallery.map((g) => g.image)])).map(abs);
  const single = p.packs[0];
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE}/products/${p.slug}#product`,
    name: p.name,
    description: p.intro,
    image: images,
    sku: p.slug,
    category: p.kind,
    brand: { "@type": "Brand", name: "UMMA" },
    manufacturer: { "@id": `${SITE}/#organization` },
    size: p.size,
    countryOfOrigin: p.listing?.countryOfOrigin || undefined,
    additionalProperty: p.facts.map((f) => ({ "@type": "PropertyValue", name: f.term, value: f.detail })),
    ...(single
      ? {
          offers: {
            "@type": "Offer",
            url: abs(`/products/${p.slug}`),
            priceCurrency: "INR",
            price: single.price,
            availability: LAUNCHED ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": `${SITE}/#organization` },
            hasMerchantReturnPolicy: returnPolicy,
            shippingDetails: shipping(single.price),
          },
        }
      : {}),
  };
};

export const allProducts = products;
