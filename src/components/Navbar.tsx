import { branchInfo } from '../data/menu';

type Props = {
  cartCount: number;
  onOpenCart: () => void;
  onNav: (id: string) => void;
};

const links = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'menu', label: 'المنيو' },
  { id: 'about', label: 'عننا' },
  { id: 'contact', label: 'تواصل' },
];

export default function Navbar({ cartCount, onOpenCart, onNav }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--brand-gold)]/25 bg-[var(--brand-dark)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={() => onNav('home')}
          className="flex items-center gap-3 rounded-xl p-1 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]"
          aria-label="قطاميطو - الصفحة الرئيسية"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--brand-red)] to-[var(--brand-red-dark)] shadow-lg shadow-black/40 ring-1 ring-[var(--brand-gold)]/50">
            <span className="text-2xl font-black text-[var(--brand-gold)]" style={{ fontFamily: 'Cairo' }}>ق</span>
          </span>
          <span className="text-start">
            <span className="block text-lg font-extrabold leading-tight text-white" style={{ fontFamily: 'Cairo' }}>
              {branchInfo.name}
            </span>
            <span className="block text-[10px] tracking-[0.25em] text-[var(--brand-gold)]">
              {branchInfo.nameEn}
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNav(l.id)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-[var(--brand-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/2${branchInfo.phone}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-xl border border-[var(--brand-gold)]/70 px-4 py-2 text-xs font-bold text-[var(--brand-gold)] transition-colors hover:bg-[var(--brand-gold)] hover:text-[var(--brand-dark)] sm:block"
          >
            اطلب دلوقتي
          </a>
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-xl bg-[var(--brand-red)] px-4 py-2 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]"
            aria-label={`فتح السلة (${cartCount} عنصر)`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[var(--brand-gold)] px-1.5 text-xs font-black text-[var(--brand-dark)] ring-2 ring-[var(--brand-dark)]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}