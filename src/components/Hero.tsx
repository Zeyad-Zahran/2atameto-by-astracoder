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
    <section id="home" className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-14">
        <div className="text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-md border border-[var(--brand-gold-deep)] bg-[var(--color-accent-soft)] px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[var(--brand-gold-deep)]">
            {branchInfo.taglineEn}
          </span>

          <h1 className="mt-3 text-4xl font-black leading-tight text-[var(--color-fg)] sm:text-6xl lg:text-7xl">
            {branchInfo.name}
          </h1>
          <p className="mt-2 text-xl font-extrabold text-[var(--brand-red)] lg:text-2xl">&laquo;{branchInfo.tagline}&raquo;</p>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--color-muted-fg)] lg:mx-0">
            سندوتشات، ميكسات على الفحم، برجر وحلويات على مزاجك — من قلب المنيو المصري.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button onClick={onOrder} className="flat-btn">
              اطلب من المنيو
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <a
              href={`https://wa.me/2${branchInfo.phone}`}
              target="_blank"
              rel="noreferrer"
              className="flat-btn-ghost"
            >
              <Phone size={18} aria-hidden="true" />
              واتساب {branchInfo.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-[var(--color-muted-fg)] lg:justify-start">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <span key={p.label} className="flex items-center gap-2">
                  <Icon size={16} className="text-[var(--brand-red)]" aria-hidden="true" />
                  {p.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-lg border border-[var(--color-border-strong)] bg-white p-2 shadow-[0_2px_0_0_var(--color-border-strong)]">
            <img
              src={heroImages.main}
              alt="سندوتشات قطاميطو الطازجة"
              loading="eager"
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
          </div>

          <div className="absolute -bottom-4 end-3 w-24 overflow-hidden rounded-md border border-[var(--color-border-strong)] bg-white p-1.5 shadow-[0_2px_0_0_var(--color-border-strong)] sm:w-32">
            <img
              src={heroImages.side}
              alt="ميكس على الفحم"
              loading="lazy"
              className="aspect-square w-full rounded object-cover"
            />
          </div>

          <div className="absolute -top-3 start-2 rounded-md border border-[var(--brand-gold-deep)] bg-[var(--brand-gold)] px-3 py-1.5 shadow-[0_2px_0_0_var(--brand-gold-deep)]">
            <div className="text-[10px] font-bold tracking-widest text-[#3D2B00]">يبدأ من</div>
            <div className="text-xl font-black leading-none text-[#3D2B00]">
              ١٣ <span className="text-xs font-bold">ج.م</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] bg-white py-2.5">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-x-6 gap-y-1 overflow-x-auto px-4 text-xs font-bold text-[var(--color-muted-fg)] sm:px-6 lg:px-8">
          <span className="whitespace-nowrap">📞 {branchInfo.phone}</span>
          <span className="whitespace-nowrap">📞 {branchInfo.phone2}</span>
          <span className="whitespace-nowrap">📷 {branchInfo.instagram}</span>
        </div>
      </div>
    </section>
  );
}