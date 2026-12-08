import { Link, useLocation } from 'react-router-dom';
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
];

export default function Navbar({ cartCount, onOpenCart, onNav }: Props) {
  const { pathname } = useLocation();
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          onClick={() => onNav('home')}
          className="flex items-center gap-2.5 rounded-lg p-1"
          aria-label="قطاميطو - الصفحة الرئيسية"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--brand-red-dark)] bg-[var(--brand-red)] shadow-[0_2px_0_0_var(--brand-red-dark)]">
            <span className="text-xl font-black text-white">ق</span>
          </span>
          <span className="text-start">
            <span className="block text-base font-extrabold leading-tight text-[var(--color-fg)]">{branchInfo.name}</span>
            <span className="block text-[10px] tracking-[0.22em] text-[var(--brand-gold-deep)]">{branchInfo.nameEn}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          {navItems.map((l) => {
            const on = isActive(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-md px-3.5 py-2 text-sm font-bold transition-colors ${
                  on
                    ? 'bg-[var(--color-accent-soft)] text-[var(--brand-red)]'
                    : 'text-[var(--color-muted-fg)] hover:bg-[var(--color-muted)] hover:text-[var(--color-fg)]'
                }`}
              >
                {l.label}
                {on && <span className="absolute inset-x-3 -bottom-[11px] h-[2px] rounded-full bg-[var(--brand-gold)]" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/2${branchInfo.phone}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md border border-[var(--color-border-strong)] bg-white px-3.5 py-2 text-xs font-bold text-[var(--brand-red)] transition-colors hover:bg-[var(--color-accent-soft)] sm:block"
          >
            اطلب دلوقتي
          </a>
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-md border border-[var(--brand-red-dark)] bg-[var(--brand-red)] px-3.5 py-2 text-sm font-bold text-white shadow-[0_2px_0_0_var(--brand-red-dark)] active:translate-y-[2px] active:shadow-none"
            aria-label={`فتح السلة (${cartCount} عنصر)`}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            <span className="hidden sm:inline">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full border border-[var(--brand-gold-deep)] bg-[var(--brand-gold)] px-1.5 text-xs font-black text-[#3D2B00]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}