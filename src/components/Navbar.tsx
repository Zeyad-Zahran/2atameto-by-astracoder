import { useState } from 'react';
import { ShoppingBag, Phone, Menu as MenuIcon, X } from 'lucide-react';
import { branchInfo } from '../data/menu';

type Props = {
  cartCount: number;
  onOpenCart: () => void;
  page: string;
  onNavigate: (page: string) => void;
};

const links = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'menu', label: 'المنيو' },
  { id: 'about', label: 'عننا' },
];

export default function Navbar({ cartCount, onOpenCart, page, onNavigate }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#CCFBF1] bg-[#F0FDFA]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 rounded-2xl px-1 py-1 text-start transition hover:opacity-85"
          aria-label="قطاميطو — الصفحة الرئيسية"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0891B2] text-lg font-black text-white shadow-md shadow-[#0891B2]/30">
            ق
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-black leading-tight text-[#134E4A]">{branchInfo.name}</span>
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#0891B2]">
              {branchInfo.nameEn}
            </span>
          </span>
        </button>

        <nav
          className="hidden items-center gap-1 rounded-full border border-[#CCFBF1] bg-white p-1 md:flex"
          aria-label="التنقل الرئيسي"
        >
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => onNavigate(l.id)}
              aria-current={page === l.id ? 'page' : undefined}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                page === l.id
                  ? 'bg-[#0891B2] text-white shadow-sm'
                  : 'text-[#475569] hover:bg-[#E8F1F6] hover:text-[#0891B2]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${branchInfo.phone}`}
            className="hidden items-center gap-2 rounded-xl border border-[#0891B2] px-3.5 py-2 text-xs font-bold text-[#0891B2] transition hover:bg-[#0891B2] hover:text-white sm:flex"
          >
            <Phone size={14} aria-hidden="true" />
            اطلب دلوقتي
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-[#134E4A] px-3.5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0F3F3C] active:scale-95"
            aria-label={`فتح السلة، ${cartCount} عنصر`}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span className="hidden sm:inline">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -start-1.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#16A34A] px-1 text-[11px] font-black tabular-nums text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CCFBF1] bg-white text-[#134E4A] transition hover:bg-[#E8F1F6] md:hidden"
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={open}
          >
            {open ? <X size={18} aria-hidden="true" /> : <MenuIcon size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#CCFBF1] bg-white px-4 py-3 md:hidden" aria-label="التنقل المحمول">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                onNavigate(l.id);
                setOpen(false);
              }}
              className={`mt-1 block w-full rounded-xl px-4 py-2.5 text-start text-sm font-bold transition ${
                page === l.id ? 'bg-[#0891B2] text-white' : 'text-[#475569] hover:bg-[#E8F1F6]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}