import { useEffect } from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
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
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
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
      <div onClick={onClose} className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-label="سلة الطلب" aria-modal="true" className={`absolute start-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-primary)] px-5 py-4 text-white">
          <div>
            <h3 className="text-lg font-black">سلة الطلب</h3>
            <p className="text-xs text-white/70">{count} عنصر</p>
          </div>
          <button onClick={onClose} className="rounded-lg bg-white/15 p-2 hover:bg-white/25" aria-label="إغلاق">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[var(--color-muted-fg)]">
              <ShoppingBag size={48} aria-hidden="true" className="text-[var(--color-border)]" />
              <p className="mt-4 font-bold text-[var(--color-fg)]">السلة فاضية</p>
              <p className="text-sm">ضيف أصناف من المنيو عشان تطلب</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((l) => (
                <li key={l.id} className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <div className="flex-1">
                    <p className="font-bold text-[var(--color-fg)]">{l.name}</p>
                    <p className="text-xs text-[var(--color-muted-fg)]">
                      {l.price} ج.م × {l.qty} = <span className="font-bold text-[var(--color-primary)]">{l.price * l.qty} ج.م</span>
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white p-1">
                      <button onClick={() => onDec(l.id)} className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-muted)] font-black text-[var(--color-fg)] hover:bg-[var(--color-border)]" aria-label={`تقليل ${l.name}`}>−</button>
                      <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                      <button onClick={() => onInc(l.id)} className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-primary)] font-black text-white hover:opacity-90" aria-label={`زيادة ${l.name}`}>+</button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(l.id)} className="text-[var(--color-muted-fg)] hover:text-[var(--color-accent)]" aria-label={`حذف ${l.name}`}>
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--color-border)] bg-white px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--color-muted-fg)]">الإجمالي</span>
            <span className="text-2xl font-black text-[var(--color-primary)]">{total} ج.م</span>
          </div>
          <button onClick={checkout} disabled={lines.length === 0} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40">اطلب عبر واتساب</button>
          <p className="mt-2 text-center text-[11px] text-[var(--color-muted-fg)]">سيتم إنشاء الطلب على واتساب مباشرة</p>
        </div>
      </aside>
    </div>
  );
}