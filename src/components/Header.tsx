"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Nav } from "@/content/site";
import { useCart } from "./cart";
import { CountrySelect } from "./country";

type MenuProduct = { slug: string; name: string; short: string; image: string };

type Props = {
  nav: Nav;
  products: MenuProduct[];
  announcement: { text: string; href: string };
};

type Panel = "shop" | "learn" | null;

export function Header({ nav, products, announcement }: Props) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const timer = useRef<number | undefined>(undefined);
  const bar = useRef<HTMLDivElement>(null);
  const link = "hover:underline hover:decoration-brass hover:underline-offset-[6px]";
  const bySlug = (slug: string) => products.find((p) => p.slug === slug);

  // Close the open panel on Escape or a click outside the header.
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const onClick = (e: MouseEvent) => {
      if (bar.current && !bar.current.contains(e.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [panel]);

  const hoverOpen = (p: Panel) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPanel(p), 120);
  };
  const hoverClose = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPanel(null), 180);
  };
  const close = () => {
    setPanel(null);
    setMenu(false);
  };

  const trigger = (p: Exclude<Panel, null>, label: string) => (
    <button
      className={`inline-flex items-center gap-1.5 ${link} ${panel === p ? "underline decoration-brass underline-offset-[6px]" : ""}`}
      aria-expanded={panel === p}
      aria-controls={`panel-${p}`}
      onClick={() => setPanel(panel === p ? null : p)}
      onMouseEnter={() => hoverOpen(p)}
      onMouseLeave={hoverClose}
    >
      {label}
      <span className={`text-[10px] text-brass transition-transform ${panel === p ? "rotate-180" : ""}`} aria-hidden="true">
        ▾
      </span>
    </button>
  );

  return (
    <>
      <Link
        href={announcement.href}
        className="block bg-green-deep px-4 py-2.5 text-center text-[13px] tracking-[0.04em] text-ivory"
      >
        {announcement.text}
      </Link>
      <header className="sticky top-0 z-40 border-b border-brass/30 bg-ivory/95 backdrop-blur" ref={bar}>
        <div className="wrap grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
            {trigger("shop", "Shop")}
            {trigger("learn", "Learn")}
            {nav.links.map((n) => (
              <Link key={n.href} href={n.href} className={link} onClick={close}>
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="justify-self-start text-[15px] md:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? "Close" : "Menu"}
          </button>

          <Link href="/" aria-label="UMMA Supplements, home" className="justify-self-center" onClick={close}>
            <Image src="/img/umma-logo.svg" alt="UMMA Supplements" width={206} height={71} priority className="h-10 w-auto md:h-11" />
          </Link>

          <div className="flex items-center gap-7 justify-self-end text-[15px]">
            <div className="hidden md:block">
              <CountrySelect />
            </div>
            <Link href={nav.help.href} className={`hidden md:inline ${link}`} onClick={close}>
              {nav.help.label}
            </Link>
            <button onClick={() => setOpen(true)} className={link}>
              Cart{count > 0 ? ` (${count})` : ""}
            </button>
          </div>
        </div>

        {/* Desktop panels */}
        {panel === "shop" && (
          <div
            id="panel-shop"
            className="absolute inset-x-0 top-full hidden border-b border-brass/30 bg-ivory md:block"
            onMouseEnter={() => hoverOpen("shop")}
            onMouseLeave={hoverClose}
          >
            <div className="wrap grid grid-cols-12 gap-10 py-10">
              {nav.shop.groups.map((g) => (
                <div key={g.title} className="col-span-3">
                  <p className="text-[13px] text-brass-ink">{g.title}</p>
                  <ul className="mt-4 space-y-5">
                    {g.slugs.map((slug) => {
                      const p = bySlug(slug);
                      if (!p) return null;
                      return (
                        <li key={slug}>
                          <Link href={`/products/${slug}`} className="group flex items-center gap-4" onClick={close}>
                            <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-stone">
                              <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />
                            </span>
                            <span>
                              <span className="display block text-[22px] leading-tight group-hover:underline group-hover:decoration-brass group-hover:underline-offset-4">
                                {p.name}
                              </span>
                              <span className="mt-0.5 block text-[14px] text-muted">{p.short}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              <Link href={nav.shop.feature.href} className="group col-span-3 block" onClick={close}>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] bg-stone">
                  <Image src={nav.shop.feature.image} alt={nav.shop.feature.alt} fill sizes="25vw" className="object-cover" />
                </span>
                <span className="display mt-4 block text-[24px] leading-tight group-hover:underline group-hover:decoration-brass group-hover:underline-offset-4">
                  {nav.shop.feature.title}
                </span>
                <span className="mt-1 block text-[14px] text-muted">{nav.shop.feature.body}</span>
              </Link>
              <div className="col-span-12 border-t border-brass/30 pt-5">
                <Link href={nav.shop.all.href} className="link text-[15px]" onClick={close}>
                  {nav.shop.all.label}
                </Link>
              </div>
            </div>
          </div>
        )}

        {panel === "learn" && (
          <div
            id="panel-learn"
            className="absolute inset-x-0 top-full hidden border-b border-brass/30 bg-ivory md:block"
            onMouseEnter={() => hoverOpen("learn")}
            onMouseLeave={hoverClose}
          >
            <ul className="wrap grid grid-cols-3 gap-x-10 gap-y-7 py-10">
              {nav.learn.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group block" onClick={close}>
                    <span className="display block text-[24px] leading-tight group-hover:underline group-hover:decoration-brass group-hover:underline-offset-4">
                      {l.label}
                    </span>
                    <span className="mt-1 block text-[14px] text-muted">{l.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Phone menu */}
        {menu && (
          <nav id="mobile-nav" aria-label="Main" className="max-h-[calc(100svh-110px)] overflow-y-auto border-t border-brass/30 md:hidden">
            <div className="wrap flex flex-col py-4">
              <p className="text-[13px] text-brass-ink">Shop</p>
              {nav.shop.groups.map((g) => (
                <div key={g.title} className="mt-3">
                  <p className="text-[13px] text-muted">{g.title}</p>
                  {g.slugs.map((slug) => {
                    const p = bySlug(slug);
                    return p ? (
                      <Link key={slug} href={`/products/${slug}`} className="display block py-1.5 text-[24px]" onClick={close}>
                        {p.name}
                      </Link>
                    ) : null;
                  })}
                </div>
              ))}
              <Link href={nav.shop.all.href} className="link mt-3 self-start text-[15px]" onClick={close}>
                {nav.shop.all.label}
              </Link>

              <p className="mt-7 text-[13px] text-brass-ink">Learn</p>
              {nav.learn.map((l) => (
                <Link key={l.href} href={l.href} className="display block py-1.5 text-[24px]" onClick={close}>
                  {l.label}
                </Link>
              ))}

              <div className="mt-7 flex flex-col border-t border-brass/30 pt-5">
                {[...nav.links, nav.help].map((n) => (
                  <Link key={n.href} href={n.href} className="py-2 text-[17px]" onClick={close}>
                    {n.label}
                  </Link>
                ))}
                <div className="py-2">
                  <CountrySelect />
                </div>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
