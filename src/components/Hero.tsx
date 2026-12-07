import { branchInfo, heroImages } from '../data/menu';

export default function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="home" className="relative overflow-hidden bg-[var(--brand-dark)] text-white">
      <div className="hero-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-[var(--brand-red)]/40 blur-[120px]" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[var(--brand-gold)]/25 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="animate-fade-in-up text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold)]/60 bg-[var(--brand-gold)]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[var(--brand-gold)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)]" aria-hidden="true" />
            {branchInfo.taglineEn}
          </span>

          <h1 className="mt-5 text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl" style={{ fontFamily: 'Cairo' }}>
            <span className="bg-gradient-to-l from-[var(--brand-gold)] via-amber-200 to-[var(--brand-gold)] bg-clip-text text-transparent drop-shadow">
              {branchInfo.name}
            </span>
          </h1>

          <p className="mt-3 text-xl font-bold text-white lg:text-2xl" style={{ fontFamily: 'Cairo' }}>
            «{branchInfo.tagline}»
          </p>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/75 lg:mx-0 lg:text-lg">
            سندوتشات، ميكسات على الفحم، برجر، حواشي وصراريخ حلو على مزاجك — من قلب المنيو المصري.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button
              onClick={onOrder}
              className="group rounded-2xl bg-[var(--brand-red)] px-8 py-4 text-base font-black text-white shadow-2xl shadow-[var(--brand-red)]/40 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-dark)]"
            >
              اطلب من المنيو
              <span className="ms-2 inline-block transition-transform group-hover:-translate-x-1" aria-hidden="true">←</span>
            </button>
            <a
              href={`https://wa.me/2${branchInfo.phone}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border-2 border-white/20 px-6 py-4 text-base font-bold text-white transition-colors hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]"
            >
              واتساب {branchInfo.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/70 lg:justify-start">
            <span className="flex items-center gap-2"><span className="text-[var(--brand-gold)]" aria-hidden="true">★</span> توصيل سريع</span>
            <span className="flex items-center gap-2"><span className="text-[var(--brand-gold)]" aria-hidden="true">★</span> على الفحم طازج</span>
            <span className="flex items-center gap-2"><span className="text-[var(--brand-gold)]" aria-hidden="true">★</span> أسعار ترضيك</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-in-up">
          <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-[var(--brand-gold)]/20 blur-sm" aria-hidden="true" />
          <div className="relative rotate-2 overflow-hidden rounded-[2rem] border-4 border-[var(--brand-gold)]/40 shadow-2xl shadow-black/60">
            <img src={heroImages.main} alt="سندوتشات قطاميطو الطازجة" loading="eager" className="aspect-[4/3] w-full object-cover" />
          </div>

          <div className="animate-float absolute -bottom-6 -right-2 w-40 overflow-hidden rounded-2xl border-4 border-[var(--brand-dark)] shadow-2xl sm:w-48">
            <img src={heroImages.side} alt="ميكس على الفحم" loading="lazy" className="aspect-square w-full object-cover" />
          </div>

          <div className="animate-float absolute -top-6 start-2 rounded-2xl border border-[var(--brand-gold)]/40 bg-[var(--brand-dark)]/95 px-4 py-3 shadow-xl backdrop-blur">
            <div className="text-[10px] font-bold tracking-widest text-[var(--brand-gold)]">يبدأ من</div>
            <div className="text-2xl font-black text-white" style={{ fontFamily: 'Cairo' }}>١٢ <span className="text-sm">ج.م</span></div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/50 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-8 gap-y-2 overflow-x-auto px-4 text-xs font-bold text-white/80 sm:px-6 lg:px-8">
          <span className="whitespace-nowrap">📞 {branchInfo.phone}</span>
          <span className="whitespace-nowrap">📞 {branchInfo.phone2}</span>
          <span className="whitespace-nowrap">📷 {branchInfo.instagram}</span>
        </div>
      </div>
    </section>
  );
}