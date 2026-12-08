import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { branchInfo } from '../data/menu';

type Props = {
  cartCount: number;
  onOpenCart: () => void;
  onNav: (id: string) => void;
};

const navItems = [
  { to: '/', label: 'الرئيسية' },
  { to: '/menu', label: 'المنيو' },
  { to: '/about', label: 'عننا' },
  { to: '/#contact', label: 'تواصل' },
];

export default function Navbar({ cartCount, onOpenCart, onNav }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={() => onNav('home')}
          className="flex items-center gap-3 rounded-xl p-1 transition-transform hover:scale-[1.02]"
          aria-label="قطاميطو - الصفحة الرئيسية"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] shadow-lg">
            <span className="text-2xl font-black text-white">ق</span>
          </span>
          <span className="text-start">
            <span className="block text-lg font-extrabold leading-tight text-[var(--color-fg)]">{branchInfo.name}</span>
            <span className="block text-[10px] tracking-[0.25em] text-[var(--color-primary)]">{branchInfo.nameEn}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          {navItems.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-[var(--color-muted-fg)] transition-colors hover:bg-[var(--color-muted)] hover:text-[var(--color-primary)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/2${branchInfo.phone}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-xl border border-[var(--color-primary)]/40 px-4 py-2 text-xs font-bold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white sm:block"
          >
            اطلب دلوقتي
          </a>
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-[var(--color-primary)]/25 transition-transform hover:scale-105 active:scale-95"
            aria-label={`فتح السلة (${cartCount} عنصر)`}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            <span className="hidden sm:inline">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 text-xs font-black text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}