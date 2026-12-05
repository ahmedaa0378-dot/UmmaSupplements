import type { MetadataRoute } from "next";
import { INDEXABLE, SITE } from "@/lib/seo";

/*
  Search engines and AI answer engines are welcome: being cited in ChatGPT, Perplexity, Gemini and
  Google's AI Overviews is part of the plan (step 50). To stop AI training while staying visible in
  AI search, move GPTBot, Google-Extended, Applebot-Extended, ClaudeBot and CCBot to the disallow group.
  Preview deployments are closed to everyone.
*/
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/account/", "/checkout/"] },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: ["/api/", "/admin/", "/account/", "/checkout/"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
