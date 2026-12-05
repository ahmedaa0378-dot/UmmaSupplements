import { policy } from "@/content/legal";
import { products } from "@/content/site";
import { abs, LAUNCHED } from "@/lib/seo";

/*
  Google Merchant Center product feed (RSS 2.0 with the g: namespace), for free Shopping
  listings. Add https://ummasupplements.com/feeds/google.xml as a scheduled fetch in
  Merchant Center at launch. Products without a price are left out.
*/
const category: Record<string, string> = {
  "Food supplement": "Health & Beauty > Health Care > Fitness & Nutrition > Vitamins & Supplements",
  Food: "Food, Beverages & Tobacco > Food Items > Cooking & Baking Ingredients",
  "Personal care": "Health & Beauty > Personal Care",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const items = products
    .filter((p) => p.packs.length)
    .map((p) => {
      const price = p.packs[0].price;
      const extra = Array.from(new Set(p.gallery.map((g) => g.image)))
        .filter((img) => img !== p.image)
        .slice(0, 10)
        .map((img) => `<g:additional_image_link>${esc(abs(img))}</g:additional_image_link>`)
        .join("");
      return `<item>
<g:id>${esc(p.slug)}</g:id>
<g:title>${esc(p.seo?.title ?? p.name)}</g:title>
<g:description>${esc(p.seo?.description ?? p.intro)}</g:description>
<g:link>${esc(abs(`/products/${p.slug}`))}</g:link>
<g:image_link>${esc(abs(p.image))}</g:image_link>${extra}
<g:availability>${LAUNCHED ? "in_stock" : "out_of_stock"}</g:availability>
<g:price>${price.toFixed(2)} INR</g:price>
<g:brand>UMMA</g:brand>
<g:condition>new</g:condition>
<g:identifier_exists>no</g:identifier_exists>
<g:google_product_category>${esc(category[p.kind])}</g:google_product_category>
<g:product_type>${esc(p.kind)}</g:product_type>
<g:shipping><g:country>IN</g:country><g:price>${price >= policy.freeShippingAbove ? "0.00" : policy.shippingFee.toFixed(2)} INR</g:price></g:shipping>
</item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>UMMA Supplements</title>
<link>${abs("/")}</link>
<description>UMMA Supplements product feed</description>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
