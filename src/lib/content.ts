import { certificate, checks, company, cycle, guide, home, myths, nav, products, quickAnswers, reviews } from "@/content/site";

/*
  Single entry point for content. Pages only call these functions, so when Supabase is
  connected the bodies change to database reads and no page needs to be touched.
*/

export async function getHome() {
  return home;
}

export async function getProducts() {
  return products;
}

export async function getProduct(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getCertificate() {
  return certificate;
}

export async function getCompany() {
  return company;
}

export async function getNav() {
  return nav;
}

export async function getReviews() {
  return reviews;
}

export async function getGuide() {
  return guide;
}

export async function getChecks() {
  return checks;
}

export async function getCycle() {
  return cycle;
}

export async function getMyths() {
  return myths;
}

export async function getQuickAnswers() {
  return quickAnswers;
}
