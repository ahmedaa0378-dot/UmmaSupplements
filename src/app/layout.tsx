import type { Metadata } from "next";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { CountryProvider } from "@/components/country";
import { ChatLauncher } from "@/components/ChatLauncher";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WelcomeOffer } from "@/components/WelcomeOffer";
import { getCompany, getHome, getNav, getProducts } from "@/lib/content";
import { BRAND, INDEXABLE, JsonLd, organization, SITE, website } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Halal Collagen Powder in India | UMMA Supplements", template: "%s | UMMA Supplements" },
  description:
    "Pure, unflavoured halal collagen peptides for men and women. One 10 g scoop a day in your chai, coffee or shake. Delivered across India.",
  applicationName: BRAND,
  alternates: { canonical: "/" },
  openGraph: { siteName: BRAND, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [home, nav, company, products] = await Promise.all([getHome(), getNav(), getCompany(), getProducts()]);
  const menuProducts = products.map(({ slug, name, short, image }) => ({ slug, name, short, image }));

  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={[organization(), website()]} />
        <CountryProvider>
        <CartProvider>
          <Header nav={nav} products={menuProducts} announcement={home.announcement} />
          <main>{children}</main>
          <Footer />
          <ChatLauncher faq={home.faq} whatsapp={company.whatsapp} />
          <WelcomeOffer />
          <CookieConsent />
        </CartProvider>
        </CountryProvider>
      </body>
    </html>
  );
}
