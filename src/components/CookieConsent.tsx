"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/*
  Cookie choice. Essential cookies (cart, country) always run. Analytics and advertising tags
  (GA4, Meta Pixel) must only load when consent() returns "all"; they listen for "umma:consent".
*/
const KEY = "umma_consent";
export type Consent = "all" | "essential";

export function consent(): Consent | null {
  try {
    return (localStorage.getItem(KEY) as Consent | null) ?? null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!consent()) setOpen(true);
  }, []);

  const choose = (c: Consent) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    window.dispatchEvent(new CustomEvent("umma:consent", { detail: c }));
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-3 z-50 rounded-[var(--radius-panel)] border border-brass/40 bg-ivory p-5 shadow-[0_8px_30px_rgba(14,59,46,0.12)] md:left-6 md:right-auto md:max-w-[420px]"
    >
      <p className="text-[15px]">
        We use essential cookies to run the shop. With your permission we would also use analytics and advertising
        cookies to improve the site and our ads.{" "}
        <Link href="/privacy" className="link">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button className="btn btn-primary flex-1" onClick={() => choose("all")}>
          Accept all
        </button>
        <button className="btn btn-outline flex-1" onClick={() => choose("essential")}>
          Essential only
        </button>
      </div>
    </div>
  );
}
