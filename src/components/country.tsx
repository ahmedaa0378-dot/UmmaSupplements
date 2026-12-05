"use client";

import { createContext, useContext, useEffect, useState } from "react";

/*
  Where the visitor shops from. India sells now; the US and UK show a waitlist until UMMA
  can ship there. The choice is kept in a cookie so the server can read it later.
*/
export const COUNTRIES = [
  { code: "IN", name: "India", currency: "₹", sells: true },
  { code: "US", name: "United States", currency: "$", sells: false },
  { code: "GB", name: "United Kingdom", currency: "£", sells: false },
] as const;

export type CountryCode = (typeof COUNTRIES)[number]["code"];
const COOKIE = "umma_country";

type Ctx = { country: (typeof COUNTRIES)[number]; setCountry: (c: CountryCode) => void };
const CountryContext = createContext<Ctx | null>(null);

export function CountryProvider({ children }: { children: React.ReactNode }) {
  const [code, setCode] = useState<CountryCode>("IN");

  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )umma_country=([A-Z]{2})/);
    const saved = m?.[1] as CountryCode | undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && COUNTRIES.some((c) => c.code === saved)) setCode(saved);
  }, []);

  const setCountry = (c: CountryCode) => {
    setCode(c);
    document.cookie = `${COOKIE}=${c}; path=/; max-age=31536000; samesite=lax`;
  };

  const country = COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
  return <CountryContext.Provider value={{ country, setCountry }}>{children}</CountryContext.Provider>;
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error("useCountry must be used inside CountryProvider");
  return ctx;
}

/* The current country as text, with a native select laid invisibly over it. */
export function CountrySelect({ className = "" }: { className?: string }) {
  const { country, setCountry } = useCountry();
  return (
    <label
      className={`relative inline-flex cursor-pointer items-center gap-1.5 text-[15px] focus-within:outline focus-within:outline-1 focus-within:outline-offset-4 focus-within:outline-green ${className}`}
    >
      <span className="sr-only">Shipping country</span>
      <span aria-hidden="true">
        {country.name} ({country.currency})
      </span>
      <span className="text-[10px] text-brass" aria-hidden="true">
        ▾
      </span>
      <select
        value={country.code}
        onChange={(e) => setCountry(e.target.value as CountryCode)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.name} ({c.currency})
          </option>
        ))}
      </select>
    </label>
  );
}

/* Shown in place of the buy button outside India. Stored on this device until the database exists. */
export function Waitlist({ product }: { product: string }) {
  const { country } = useCountry();
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");

  if (done) {
    return (
      <p className="rounded-[var(--radius-card)] border border-brass/40 bg-paper p-4">
        Thank you. We will email you when UMMA ships to the {country.name === "United States" ? "US" : "UK"}.
      </p>
    );
  }
  return (
    <form
      className="rounded-[var(--radius-card)] border border-brass/40 bg-paper p-5"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const list = JSON.parse(localStorage.getItem("umma_waitlist") || "[]");
          list.push({ email, country: country.code, product, at: new Date().toISOString() });
          localStorage.setItem("umma_waitlist", JSON.stringify(list));
        } catch {}
        setDone(true);
      }}
    >
      <p className="display text-[26px] leading-tight">We ship within India for now.</p>
      <p className="mt-2 text-muted">
        Leave your email and we will tell you when UMMA ships to the {country.name}.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="waitlist-email">
          Email
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-[var(--radius-card)] border border-brass/50 bg-ivory px-4 py-3"
        />
        <button className="btn btn-primary">Join the waitlist</button>
      </div>
    </form>
  );
}
