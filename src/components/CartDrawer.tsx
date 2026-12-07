import { useEffect } from 'react';
import { branchInfo, type MenuItem } from '../data/menu';

export type CartLine = MenuItem & { qty: number };

type Props = {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function CartDrawer({ open, lines, onClose, onInc, onDec, onRemove }: Props) {
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    if (open) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const checkout = () => {
    const linesTxt = lines.map((l) => `• ${l.name} × ${l.qty} = ${l.price * l.qty} ج.م`).join('\n');
    const msg = `أهلاً قطاميطو 👋\nعايز أطلب:\n\n${linesTxt}\n\nالإجمالي: ${total} ج.م`;
    window.open(`https://wa.me/2${branchInfo.phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-label="سلة الطلب"
        aria-modal="true"
        className={`absolute start-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--brand-dark)] px-5 py-4 text-white">
          <div>
            <h3 className="text-lg font-black" style={{ fontFamily: 'Cairo' }}>سلة الطلب</h3>
            <p className="text-xs text-white/60">{count} عنصر</p>
          </div>
          <button onClick={onClose} className="rounded-lg bg-white/10 p-2 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]" aria-label="إغلاق">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[var(--muted-fg)]">
              <div className="text-5xl" aria-hidden="true">🛒</div>
              <p className="mt-4 font-bold text-[var(--fg)]">السلة فاضية</p>
              <p className="text-sm">ضيف أصناف من المنيو عشان تطلب</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((l) => (
                <li key={l.id} className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <div className="flex-1">
                    <p className="font-bold text-[var(--fg)]">{l.name}</p>
                    <p className="text-xs text-[var(--muted-fg)]">
                      {l.price} ج.م × {l.qty} = <span className="font-bold text-[var(--brand-red)]">{l.price * l.qty} ج.م</span>
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white p-1">
                      <button onClick={() => onDec(l.id)} className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--muted)] font-black text-[var(--fg)] hover:bg-[var(--border)]" aria-label={`تقليل ${l.name}`}>−</button>
                      <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                      <button onClick={() => onInc(l.id)} className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--brand-red)] font-black text-white hover:opacity-90" aria-label={`زيادة ${l.name}`}>+</button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(l.id)} className="text-[var(--muted-fg)] hover:text-[var(--brand-red)]" aria-label={`حذف ${l.name}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--border)] bg-white px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--muted-fg)]">الإجمالي</span>
            <span className="text-2xl font-black text-[var(--brand-red)]" style={{ fontFamily: 'Cairo' }}>{total} ج.م</span>
          </div>
          <button
            onClick={checkout}
            disabled={lines.length === 0}
            className="w-full rounded-xl bg-[#25D366] py-3.5 text-base font-black text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            اطلب عبر واتساب
          </button>
          <p className="mt-2 text-center text-[11px] text-[var(--muted-fg)]">سيتم إنشاء الطلب على واتساب مباشرة</p>
        </div>
      </aside>
    </div>
  );
}