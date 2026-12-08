import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories, menu, type MenuItem } from '../data/menu';

export default function MenuSection({ onAdd, standalone = false }: { onAdd: (item: MenuItem) => void; standalone?: boolean }) {
  const [active, setActive] = useState<string>('offers');
  const activeCat = categories.find((c) => c.id === active) ?? categories[0];
  const items = useMemo(() => menu.filter((m) => m.category === active), [active]);
  const navigate = useNavigate();

  return (
    <section id="menu" className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${standalone ? 'py-16 lg:py-20' : 'py-16'}`}>
      <div className="text-center">
        <span className="inline-block rounded-full bg-[var(--color-primary)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">قائمة الطعام</span>
        <h2 className="mt-3 text-4xl font-black text-[var(--color-fg)] sm:text-5xl">
          اختار <span className="text-[var(--color-primary)]">اللي بتحبه</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-[var(--color-muted-fg)]">اختار المكونات اللي بتحبها... والباقي علينا.</p>
        {standalone && (
          <button
            onClick={() => navigate('/')}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-muted-fg)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            ← رجوع للرئيسية
          </button>
        )}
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
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                  on
                    ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/30'
                    : 'border border-[var(--color-border)] bg-white text-[var(--color-muted-fg)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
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
        <p className="inline-block rounded-full bg-[var(--color-muted)] px-4 py-1.5 text-xs font-semibold text-[var(--color-muted-fg)]">
          {activeCat.icon} {activeCat.hint ?? `${items.length} صنف متاح`}
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="soft-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold leading-snug text-[var(--color-fg)]">{item.name}</h3>
                {item.featured && (
                  <span className="shrink-0 rounded-full bg-[var(--color-accent)]/15 px-2 py-0.5 text-[10px] font-black text-[var(--color-accent)]">★ مميز</span>
                )}
              </div>
              {item.desc && <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-fg)]">{item.desc}</p>}
            </div>

            <div className="mt-5 flex items-end justify-between gap-3">
              <div>
                <div className="text-2xl font-black leading-none text-[var(--color-primary)]">
                  {item.price}
                  <span className="ms-1 text-sm font-bold text-[var(--color-muted-fg)]">ج.م</span>
                </div>
                {item.priceAlt != null && (
                  <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-[var(--color-muted)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--color-muted-fg)]">
                    {item.priceAltLabel ?? 'بديل'}: <span className="font-black text-[var(--color-primary)]">{item.priceAlt} ج.م</span>
                  </div>
                )}
              </div>
              <button onClick={() => onAdd(item)} className="btn-primary !px-4 !py-2.5 !text-sm">+ أضف</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}