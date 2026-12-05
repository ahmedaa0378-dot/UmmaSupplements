import { legalPages, policy } from "@/content/legal";
import { checks, company, home, myths, products } from "@/content/site";
import { abs } from "@/lib/seo";

/*
  llms.txt: a plain summary of the site for AI answer engines (ChatGPT, Perplexity, Claude,
  Gemini). Built from the same content as the pages, so it never drifts from them.
*/
export async function GET() {
  const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
  const lines: string[] = [
    "# UMMA Supplements",
    "",
    "> Single-ingredient halal collagen and everyday nutrition for men and women in India. Unflavoured collagen peptides, 10 g a scoop, with halal certificate details published on the website.",
    "",
    `UMMA Supplements is an Indian brand marketed by ${company.marketedBy}. It sells online at ummasupplements.com and delivers across India.`,
    "",
    "## Products",
    "",
    ...products.map(
      (p) =>
        `- [${p.name}](${abs(`/products/${p.slug}`)}): ${p.short}. ${p.kind}, ${p.size}.${
          p.packs[0] ? ` Price ${inr(p.packs[0].price)} (provisional until launch).` : ""
        } Ingredients: ${p.ingredients}`,
    ),
    "",
    "## Collagen facts",
    "",
    ...home.facts.map((f) => `- ${f.value}: ${f.label}`),
    ...checks.rows.map((r) => `- ${r.check}: ${r.umma}`),
    "",
    "## What the research says",
    "",
    ...home.research.studies.map((s) => `- ${s.label} (${s.source}): ${s.detail}`),
    `- ${home.research.note}`,
    "",
    "## Myth and fact",
    "",
    ...myths.items.map((m) => `- Myth: ${m.myth} Fact: ${m.fact}`),
    "",
    "## Common questions",
    "",
    ...home.faq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Guides",
    "",
    `- [The collagen guide](${abs("/collagen-guide")}): what collagen is, hydrolysed peptides, types I and III, bovine or marine, how much and how long.`,
    `- [Our story](${abs("/our-story")}): what UMMA promises, including halal you can check.`,
    "",
    "## Policies",
    "",
    `- Delivery across India; free shipping from ${inr(policy.freeShippingAbove)}; cash on delivery up to ${inr(policy.codLimit)} on eligible pincodes.`,
    `- Unopened products can be returned within ${policy.returnWindowDays} days of delivery.`,
    ...legalPages.map((l) => `- [${l.title}](${abs(`/${l.slug}`)})`),
    `- [Contact](${abs("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
