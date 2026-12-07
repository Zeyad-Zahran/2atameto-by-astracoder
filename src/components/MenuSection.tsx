import { useMemo, useState } from 'react';
import { categories, menu, type MenuItem } from '../data/menu';

export default function MenuSection({ onAdd }: { onAdd: (item: MenuItem) => void }) {
  const [active, setActive] = useState<string>('offers');
  const activeCat = categories.find((c) => c.id === active) ?? categories[0];
  const items = useMemo(() => menu.filter((m) => m.category === active), [active]);

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--brand-red)]">قائمة الطعام</span>
        <h2 className="mt-2 text-4xl font-black text-[var(--fg)] sm:text-5xl" style={{ fontFamily: 'Cairo' }}>
          اختار <span className="text-[var(--brand-red)]">اللي بتحبه</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-[var(--muted-fg)]">
          اختار المكونات اللي بتحبها... والباقي علينا.
        </p>
      </div>

      <div className="mt-8 -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
          {categories.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                aria-pressed={on}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] ${
                  on
                    ? 'scale-105 bg-[var(--brand-red)] text-white shadow-lg shadow-[var(--brand-red)]/30'
                    : 'border border-[var(--border)] bg-white text-[var(--muted-fg)] hover:border-[var(--brand-red)] hover:text-[var(--brand-red)]'
                }`}
              >
                <span aria-hidden="true">{c.icon}</span>
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="inline-block rounded-full bg-[var(--muted)] px-4 py-1.5 text-xs font-semibold text-[var(--muted-fg)]">
          {activeCat.icon} {activeCat.hint ?? `${items.length} صنف متاح`}
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[var(--brand-gold)] hover:shadow-xl"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold leading-snug text-[var(--fg)]">{item.name}</h3>
                {item.featured && (
                  <span className="shrink-0 rounded-full bg-[var(--brand-gold)]/20 px-2 py-0.5 text-[10px] font-black text-[var(--brand-red)]">
                    ★ مميز
                  </span>
                )}
              </div>
              {item.desc && <p className="mt-2 text-sm leading-relaxed text-[var(--muted-fg)]">{item.desc}</p>}
            </div>

            <div className="mt-5 flex items-end justify-between gap-3">
              <div>
                <div className="text-2xl font-black leading-none text-[var(--brand-red)]" style={{ fontFamily: 'Cairo' }}>
                  {item.price}
                  <span className="ms-1 text-sm font-bold text-[var(--muted-fg)]">ج.م</span>
                </div>
                {item.priceAlt != null && (
                  <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-[var(--muted)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--muted-fg)]">
                    {item.priceAltLabel ?? 'بديل'}: <span className="font-black text-[var(--brand-red)]">{item.priceAlt} ج.م</span>
                  </div>
                )}
              </div>
              <button
                onClick={() => onAdd(item)}
                className="rounded-xl bg-[var(--brand-dark)] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--brand-red)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
              >
                + أضف
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}