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
      <div onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-label="سلة الطلب" aria-modal="true" className={`absolute start-0 top-0 flex h-full w-full max-w-md flex-col border-e border-[var(--color-border-strong)] bg-white transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-[var(--brand-red-dark)] bg-[var(--brand-red)] px-5 py-3.5 text-white">
          <div>
            <h3 className="text-base font-black">سلة الطلب</h3>
            <p className="text-xs text-white/75">{count} عنصر</p>
          </div>
          <button onClick={onClose} className="rounded-md border border-white/30 bg-white/10 p-1.5 hover:bg-white/20" aria-label="إغلاق">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[var(--color-muted-fg)]">
              <ShoppingBag size={44} aria-hidden="true" className="text-[var(--color-border-strong)]" />
              <p className="mt-3 font-bold text-[var(--color-fg)]">السلة فاضية</p>
              <p className="text-sm">ضيف أصناف من المنيو عشان تطلب</p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {lines.map((l) => (
                <li key={l.id} className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <div className="flex-1">
                    <p className="font-bold text-[var(--color-fg)]">{l.name}</p>
                    <p className="text-xs text-[var(--color-muted-fg)]">
                      {l.price} ج.م × {l.qty} = <span className="font-bold text-[var(--brand-red)]">{l.price * l.qty} ج.م</span>
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border-strong)] bg-white p-1">
                      <button onClick={() => onDec(l.id)} className="flex h-6 w-6 items-center justify-center rounded bg-[var(--color-muted)] text-sm font-black text-[var(--color-fg)] hover:bg-[var(--color-border)]" aria-label={`تقليل ${l.name}`}>−</button>
                      <span className="w-5 text-center text-sm font-bold">{l.qty}</span>
                      <button onClick={() => onInc(l.id)} className="flex h-6 w-6 items-center justify-center rounded bg-[var(--brand-red)] text-sm font-black text-white hover:bg-[var(--brand-red-dark)]" aria-label={`زيادة ${l.name}`}>+</button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(l.id)} className="text-[var(--color-muted-fg)] hover:text-[var(--brand-red)]" aria-label={`حذف ${l.name}`}>
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[var(--color-border)] bg-white px-5 py-4">
          <div className="mb-3 flex items-center justify-between rounded-md border border-[var(--brand-gold-deep)] bg-[var(--color-accent-soft)] px-3 py-2">
            <span className="text-sm font-bold text-[#6B4A00]">الإجمالي</span>
            <span className="text-xl font-black text-[var(--brand-red)]">{total} ج.م</span>
          </div>
          <button onClick={checkout} disabled={lines.length === 0} className="fl-btn w-full">اطلب عبر واتساب</button>
          <p className="mt-2 text-center text-[11px] text-[var(--color-muted-fg)]">سيتم إنشاء الطلب على واتساب مباشرة</p>
        </div>
      </aside>
    </div>
  );
}