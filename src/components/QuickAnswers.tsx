/* Question-led answers, short enough to quote: for readers in a hurry, search snippets and AI answers. */
export function QuickAnswers({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="quick-answers" className="wrap scroll-mt-24 py-16 md:py-24">
      <h2 className="text-[44px] md:text-[64px]">Quick answers</h2>
      <div className="mt-10 grid gap-x-16 md:grid-cols-2">
        {items.map((it) => (
          <article key={it.q} className="border-t border-brass/40 py-7">
            <h3 className="text-[28px] leading-tight md:text-[30px]">{it.q}</h3>
            <p className="mt-3 text-muted">{it.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
