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

export const metadata: Metadata = {
  metadataBase: new URL("https://ummasupplements.com"),
  title: { default: "UMMA Supplements | Collagen for every day", template: "%s | UMMA Supplements" },
  description:
    "Pure, unflavoured halal collagen peptides for men and women. One scoop a day in your chai, coffee or shake.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [home, nav, company, products] = await Promise.all([getHome(), getNav(), getCompany(), getProducts()]);
  const menuProducts = products.map(({ slug, name, short, image }) => ({ slug, name, short, image }));

  return (
    <html lang="en-IN">
      <body>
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
