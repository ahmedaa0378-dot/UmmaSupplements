import type { MetadataRoute } from "next";
import { legalPages } from "@/content/legal";
import { media } from "@/content/media";
import { products } from "@/content/site";
import { abs, CONTENT_UPDATED } from "@/lib/seo";

/* Every public page, with its images, so new products appear here as soon as they are added. */
export default function sitemap(): MetadataRoute.Sitemap {
  const at = new Date(CONTENT_UPDATED);
  const page = (path: string, priority: number, images: string[] = []): MetadataRoute.Sitemap[number] => ({
    url: abs(path),
    lastModified: at,
    changeFrequency: "weekly",
    priority,
    ...(images.length ? { images: Array.from(new Set(images)).map(abs) } : {}),
  });
  return [
    {
      ...page("/", 1, [media.heroFibresWidePoster, media.heroTub]),
      videos: [
        {
          title: "UMMA collagen: fibres twisting into a helix",
          thumbnail_loc: abs(media.heroFibresWidePoster),
          description: "Green and gold collagen fibres drift across ivory paper and twist into a turning triple helix.",
          content_loc: abs(media.heroFibresWide),
        },
      ],
    },
    page("/shop", 0.9, products.map((p) => p.image)),
    ...products.map((p) => page(`/products/${p.slug}`, 0.9, [p.image, ...p.gallery.map((g) => g.image)])),
    page("/collagen-guide", 0.8),
    page("/our-story", 0.6, [media.familyBreakfast]),
    page("/help", 0.5),
    page("/contact", 0.4),
    ...legalPages.map((l) => page(`/${l.slug}`, 0.2)),
  ];
}
