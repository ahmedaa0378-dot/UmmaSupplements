// Tells Bing (and other IndexNow engines) about every URL in the sitemap.
// Run on launch day and after publishing new pages:  node scripts/indexnow.mjs
const SITE = "https://ummasupplements.com";
const KEY = "740efb608020f64c05736e2234917964"; // the matching key file is public/740efb608020f64c05736e2234917964.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "ummasupplements.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
