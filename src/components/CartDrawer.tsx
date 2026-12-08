import { useEffect } from 'react';
import { X, Trash2, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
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
        className={`absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-label="سلة الطلب"
        aria-modal="true"
        className={`absolute end-0 top-0 flex h-full w-full max-w-md flex-col bg-[#F0FDFA] shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#0E7490] bg-[#0891B2] px-5 py-4 text-white">
          <div>
            <h2 className="text-lg font-black">سلة الطلب</h2>
            <p className="text-xs text-white/90">{count} عنصر</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/90 transition hover:bg-white/20 hover:text-white"
            aria-label="إغلاق السلة"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag size={48} className="text-[#CCFBF1]" aria-hidden="true" />
              <p className="mt-4 font-black text-[#134E4A]">السلة فاضية</p>
              <p className="text-sm text-[#475569]">ضيف أصناف من المنيو عشان تطلب</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((l) => (
                <li key={l.id} className="flex items-start gap-3 rounded-2xl border border-[#CCFBF1] bg-white p-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-[#134E4A] wrap-anywhere">{l.name}</p>
                    <p className="text-xs text-[#475569] tabular-nums">
                      {l.price} ج.م × {l.qty} ={' '}
                      <span className="font-black text-[#0891B2]">{l.price * l.qty} ج.م</span>
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[#CCFBF1] bg-[#F0FDFA] p-1">
                      <button
                        type="button"
                        onClick={() => onDec(l.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md bg-[#CCFBF1] text-[#134E4A] transition hover:bg-[#0891B2] hover:text-white"
                        aria-label={`تقليل ${l.name}`}
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center text-sm font-black tabular-nums">{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => onInc(l.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md bg-[#134E4A] text-white transition hover:bg-[#0891B2]"
                        aria-label={`زيادة ${l.name}`}
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(l.id)}
                    className="text-[#475569] transition hover:text-[#0891B2]"
                    aria-label={`حذف ${l.name}`}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#CCFBF1] bg-white px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[#475569]">الإجمالي</span>
            <span className="text-2xl font-black tabular-nums text-[#0891B2]">{total} ج.م</span>
          </div>

          <button
            type="button"
            onClick={checkout}
            disabled={lines.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-3.5 text-base font-black text-white shadow-md transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <MessageCircle size={18} aria-hidden="true" />
            اطلب عبر واتساب
          </button>
          <p className="mt-2 text-center text-[11px] text-[#475569]">سيتم إنشاء الطلب على واتساب مباشرة</p>
        </div>
      </aside>
    </div>
  );
}