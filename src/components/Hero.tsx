import { ArrowLeft, Phone, Star, Clock, Flame } from 'lucide-react';
import { branchInfo, heroImages } from '../data/menu';

type Props = { onOrder: () => void };

const perks = [
  { icon: Clock, label: 'توصيل سريع' },
  { icon: Flame, label: 'على الفحم طازج' },
  { icon: Star, label: 'أسعار ترضيك' },
];

export default function Hero({ onOrder }: Props) {
  return (
    <section id="home" className="relative overflow-hidden bg-[var(--color-bg)]">
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
        <div className="absolute -top-32 -start-20 h-72 w-72 rounded-full bg-[var(--color-primary)]/20 blur-[110px] sm:h-96 sm:w-96" />
        <div className="absolute -bottom-32 -end-20 h-72 w-72 rounded-full bg-[var(--color-accent)]/15 blur-[110px] sm:h-96 sm:w-96" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="animate-fade-in-up text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[var(--color-primary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
            {branchInfo.taglineEn}
          </span>

          <h1 className="mt-5 text-5xl font-black leading-[1.05] text-[var(--color-fg)] sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-l from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-primary)] bg-clip-text text-transparent">
              {branchInfo.name}
            </span>
          </h1>

          <p className="mt-3 text-xl font-bold text-[var(--color-fg)] lg:text-2xl">&laquo;{branchInfo.tagline}&raquo;</p>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--color-muted-fg)] lg:mx-0 lg:text-lg">
            سندوتشات، ميكسات على الفحم، برجر، حواشي وصراريخ حلو على مزاجك — من قلب المنيو المصري.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button onClick={onOrder} className="btn-primary group">
              اطلب من المنيو
              <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </button>
            <a
              href={`https://wa.me/2${branchInfo.phone}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--color-border)] bg-white px-6 py-3 text-base font-bold text-[var(--color-fg)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <Phone size={18} aria-hidden="true" />
              واتساب {branchInfo.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-semibold text-[var(--color-muted-fg)] lg:justify-start">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <span key={p.label} className="flex items-center gap-2">
                  <Icon size={16} className="text-[var(--color-accent)]" aria-hidden="true" />
                  {p.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-in-up">
          <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-[var(--color-primary)]/15 blur-sm" aria-hidden="true" />
          <div className="relative rotate-2 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl">
            <img
              src={heroImages.main}
              alt="سندوتشات قطاميطو الطازجة"
              loading="eager"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="animate-float absolute -bottom-6 end-2 w-32 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:w-40">
            <img
              src={heroImages.side}
              alt="ميكس على الفحم"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>

          <div className="absolute -top-5 start-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-2.5 shadow-xl">
            <div className="text-[10px] font-bold tracking-widest text-[var(--color-primary)]">يبدأ من</div>
            <div className="text-2xl font-black leading-none text-[var(--color-fg)]">
              ١٢ <span className="text-sm font-bold">ج.م</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[var(--color-border)] bg-white py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-8 gap-y-2 overflow-x-auto px-4 text-xs font-bold text-[var(--color-muted-fg)] sm:px-6 lg:px-8">
          <span className="whitespace-nowrap">📞 {branchInfo.phone}</span>
          <span className="whitespace-nowrap">📞 {branchInfo.phone2}</span>
          <span className="whitespace-nowrap">📷 {branchInfo.instagram}</span>
        </div>
      </div>
    </section>
  );
}