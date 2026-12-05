import type { Listing, Pack } from "@/content/site";
import { inr } from "@/content/site";

const TBC = "To be confirmed";

/* Statutory listing details: MRP, net quantity, manufacturer, origin, best before and licences. */
export function ListingInfo({
  listing,
  size,
  packs,
  marketedBy,
  fssaiLicence,
  isFood,
}: {
  listing: Listing;
  size: string;
  packs: Pack[];
  marketedBy: string;
  fssaiLicence: string;
  isFood: boolean;
}) {
  const single = packs[0];
  const rows: [string, string][] = [
    ["MRP", single ? `${inr(single.price)} (inclusive of all taxes)` : TBC],
    ["Net quantity", size.split(",")[0]],
    ["Marketed by", marketedBy],
    ["Manufactured by", listing.manufacturer || TBC],
    ["Country of origin", listing.countryOfOrigin || TBC],
    ["Best before", listing.bestBefore || TBC],
  ];
  if (isFood) {
    rows.push(["FSSAI licence (marketer)", fssaiLicence || TBC]);
    rows.push(["FSSAI licence (manufacturer)", listing.manufacturerFssai || TBC]);
  }
  return (
    <details className="group border-b border-brass/40">
      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-muted">
        Product information
        <span className="text-brass transition-transform group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      <dl className="pb-4 text-[15px]">
        {rows.map(([t, d]) => (
          <div key={t} className="flex justify-between gap-6 py-1.5">
            <dt className="text-muted">{t}</dt>
            <dd className={`text-right ${d === TBC ? "italic text-muted" : ""}`}>{d}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
