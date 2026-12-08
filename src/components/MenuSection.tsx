import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { categories, menu, type MenuItem } from '../data/menu';

export default function MenuSection({ onAdd, standalone = false }: { onAdd: (item: MenuItem) => void; standalone?: boolean }) {
  const [active, setActive] = useState<string>('offers');
  const activeCat = categories.find((c) => c.id === active) ?? categories[0];
  const items = useMemo(() => menu.filter((m) => m.category === active), [active]);
  const navigate = useNavigate();

  return (
    <section id="menu" className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${standalone ? 'py-10 lg:py-14' : 'py-12'}`}>
      <div className="text-center">
        <span className="inline-block rounded-md border border-[var(--brand-gold-deep)] bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-bold tracking-[0.18em] text-[var(--brand-gold-deep)]">قائمة الطعام</span>
        <h2 className="mt-2 text-3xl font-black text-[var(--color-fg)] sm:text-4xl">
          اختار <span className="text-[var(--brand-red)]">اللي بتحبه</span>
        </h2>
        <p className="mx-auto mt-1 max-w-lg text-[var(--color-muted-fg)]">اختار المكونات اللي بتحبها... والباقي علينا.</p>
        {standalone && (
          <button
            onClick={() => navigate('/')}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-muted-fg)] hover:border-[var(--brand-gold)] hover:text-[var(--brand-red)]"
          >
            ← رجوع للرئيسية
          </button>
        )}
      </div>

      <div className="mt-6 -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
          {categories.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                aria-pressed={on}
                className={`flex items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-bold ${
                  on
                    ? 'border border-[var(--brand-red-dark)] bg-[var(--brand-red)] text-white shadow-[0_2px_0_0_var(--brand-red-dark)]'
                    : 'border border-[var(--color-border-strong)] bg-white text-[var(--color-muted-fg)] hover:border-[var(--brand-gold)] hover:text-[var(--brand-red)]'
                }`}
              >
                <span aria-hidden="true">{c.icon}</span>
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="inline-block rounded-md border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-muted-fg)]">
          {activeCat.icon} {activeCat.hint ?? `${items.length} صنف متاح`}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="flat-card flex flex-col justify-between p-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold leading-snug text-[var(--color-fg)]">{item.name}</h3>
                {item.featured && (
                  <span className="shrink-0 rounded border border-[var(--brand-gold-deep)] bg-[var(--brand-gold)] px-1.5 py-0.5 text-[10px] font-black text-[#3D2B00]">مميز</span>
                )}
              </div>
              {item.desc && <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted-fg)]">{item.desc}</p>}
            </div>

            <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-[var(--color-border)] pt-3">
              <div>
                <div className="text-xl font-black leading-none text-[var(--brand-red)]">
                  {item.price}
                  <span className="ms-1 text-xs font-bold text-[var(--color-muted-fg)]">ج.م</span>
                </div>
                {item.priceAlt != null && (
                  <div className="mt-1 inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-muted)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--color-muted-fg)]">
                    {item.priceAltLabel ?? 'بديل'}: <span className="font-black text-[var(--brand-red)]">{item.priceAlt} ج.م</span>
                  </div>
                )}
              </div>
              <button onClick={() => onAdd(item)} className="flat-btn !px-3.5 !py-2 !text-sm" aria-label={`أضف ${item.name} للسلة`}>
                <Plus size={15} aria-hidden="true" />
                أضف
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}