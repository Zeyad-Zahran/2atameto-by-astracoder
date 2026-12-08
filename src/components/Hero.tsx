import { ArrowLeft, Phone, Sparkles, Clock } from 'lucide-react';
import { branchInfo, heroImages } from '../data/menu';

export default function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F0FDFA] via-[#E0F7FA] to-[#F0FDFA]"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0891B2]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#22D3EE]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CCFBF1] bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0891B2] shadow-sm">
              <Sparkles size={12} aria-hidden="true" />
              {branchInfo.taglineEn}
            </span>

            <h1 className="mt-5 text-5xl font-black leading-none text-[#134E4A] sm:text-6xl lg:text-7xl">
              {branchInfo.name}
              <span className="mt-3 block text-2xl font-bold text-[#0891B2] sm:text-3xl">
                {branchInfo.tagline}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#475569] lg:mx-0">
              سندوتشات، ميكسات، مشويات على الفحم، برجر وحلويات — بمكونات طازجة وأسعار ترضيك.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={onOrder}
                className="group inline-flex items-center gap-2 rounded-2xl bg-[#0891B2] px-7 py-3.5 text-base font-extrabold text-white shadow-[0_18px_34px_-18px_rgba(8,145,178,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0E7490] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                اطلب من المنيو
                <ArrowLeft
                  size={18}
                  className="transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>

              <a
                href={`tel:${branchInfo.phone}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#CCFBF1] bg-white px-6 py-3.5 text-base font-bold text-[#0891B2] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#0891B2] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Phone size={17} aria-hidden="true" />
                <span className="tabular-nums">{branchInfo.phone}</span>
              </a>
            </div>

            <dl className="mx-auto mt-9 grid max-w-md grid-cols-3 gap-3 lg:mx-0">
              {[
                { k: '★ 4.9', v: 'تقييم العملاء' },
                { k: '+50', v: 'صنف في المنيو' },
                { k: '٢٠ د', v: 'متوسط التوصيل' },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-2xl border border-[#CCFBF1] bg-white/90 p-3 text-center shadow-sm"
                >
                  <dt className="text-lg font-black text-[#0891B2]">{s.k}</dt>
                  <dd className="text-[11px] font-semibold text-[#475569]">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border-[6px] border-white bg-[#E8F1F6] shadow-[0_30px_60px_-30px_rgba(19,78,74,0.35)]">
              <img
                src={heroImages.main}
                alt="سندوتشات قطاميطو الطازجة"
                className="aspect-[4/5] w-full object-cover"
                loading="eager"
                width={640}
                height={800}
              />
            </div>

            <div className="absolute -bottom-5 start-4 rounded-2xl border border-[#CCFBF1] bg-white px-4 py-2.5 shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">متاح الآن</p>
              <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#16A34A]">
                <Clock size={13} aria-hidden="true" />
                ١٢ ظ – ٢ ص
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}