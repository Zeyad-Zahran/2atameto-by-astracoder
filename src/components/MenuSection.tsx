import { useMemo, useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { categories, menu, type MenuItem } from '../data/menu';

export default function MenuSection({ onAdd }: { onAdd: (item: MenuItem) => void }) {
  const [active, setActive] = useState('offers');
  const activeCat = categories.find((c) => c.id === active) ?? categories[0];
  const items = useMemo(() => menu.filter((m) => m.category === active), [active]);

  return (
    <section id="menu" className="bg-[#FAF7F2] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B21E32]">قائمة الطعام</span>
          <h2 className="mt-2 text-3xl font-black text-[#1A1A1A] sm:text-4xl">
            اختار <span className="text-[#D7263D]">اللي بتحبه</span>
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[#5C4F45]">اختار المكونات اللي بتحبها... والباقي علينا.</p>
        </div>

        <div className="mt-7 -mx-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center" role="tablist" aria-label="أقسام المنيو">
            {categories.map((c) => {
              const on = c.id === active;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  role="tab"
                  aria-selected={on}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
                    on
                      ? 'bg-[#D7263D] text-white shadow-md shadow-[#D7263D]/35'
                      : 'border border-[#E4D9C9] bg-white text-[#5C4F45] hover:border-[#D7263D] hover:text-[#B21E32]'
                  }`}
                >
                  <span aria-hidden="true">{c.icon}</span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 text-center">
          <p className="inline-block rounded-full bg-[#1A1A1A] px-4 py-1.5 text-xs font-bold text-[#FFD9A0]">
            {activeCat.hint ?? `${items.length} صنف متاح`}
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E4D9C9] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#D7263D]/60 hover:shadow-lg hover:shadow-[#D7263D]/10"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-extrabold leading-snug text-[#1A1A1A] wrap-anywhere">{item.name}</h3>
                  {item.featured && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F4A261]/25 px-2 py-0.5 text-[10px] font-black text-[#8A4A06]">
                      <Star size={9} aria-hidden="true" className="fill-current" /> مميز
                    </span>
                  )}
                </div>
                {item.desc && <p className="mt-1.5 text-sm leading-relaxed text-[#5C4F45]">{item.desc}</p>}
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <div className="text-xl font-black leading-none text-[#B21E32] tabular-nums">
                    {item.price}
                    <span className="ms-1 text-xs font-bold text-[#5C4F45]">ج.م</span>
                  </div>
                  {item.priceAlt != null && (
                    <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#F2EDE6] px-1.5 py-0.5 text-[11px] font-bold text-[#5C4F45]">
                      {item.priceAltLabel ?? 'بديل'}: <span className="font-black tabular-nums text-[#1A1A1A]">{item.priceAlt} ج.م</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onAdd(item)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#1A1A1A] px-3.5 py-2 text-sm font-bold text-white transition hover:bg-[#D7263D] active:scale-95"
                  aria-label={`أضف ${item.name} إلى السلة`}
                >
                  <Plus size={14} aria-hidden="true" /> أضف
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}