import { ArrowLeft } from 'lucide-react';
import Hero from '../components/Hero';
import BentoFeatures from '../components/BentoFeatures';
import PromoBanner from '../components/PromoBanner';
import { heroImages, branchInfo } from '../data/menu';

export default function Home({ onOrder, onSeeMenu }: { onOrder: () => void; onSeeMenu: () => void }) {
  return (
    <>
      <Hero onOrder={onOrder} />
      <BentoFeatures />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border-4 border-[#0891B2] shadow-xl shadow-[#0891B2]/20">
              <img
                src={heroImages.card}
                alt="برجر قطاميطو"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                width={768}
                height={960}
              />
            </div>

            <div className="min-w-0">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0891B2]">الأكثر طلباً</span>
              <h2 className="mt-2 text-3xl font-black text-[#134E4A] sm:text-4xl">
                البرجر والحلو على قمة القائمة
              </h2>
              <p className="mt-3 leading-relaxed text-[#475569]">
                من السماش برجر المشوي على الفحم، لصاروخ قطاميطو بالشوكولاتة والبستاشيو — كل حاجة محضّرة طازة عشان تدوق أحلى قطمة.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {['سماش برجر', 'صاروخ حلو', 'ميكسات فحم'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#CCFBF1] bg-[#F0FDFA] px-3 py-1 text-xs font-bold text-[#475569]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={onSeeMenu}
                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0891B2] px-6 py-3 font-black text-white shadow-lg shadow-[#0891B2]/35 transition duration-200 hover:bg-[#0E7490] motion-reduce:transition-none"
              >
                شوف المنيو كامل
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                <span className="font-bold tabular-nums text-[#134E4A]">{branchInfo.phone}</span>
                <span className="text-[#CCFBF1]" aria-hidden="true">·</span>
                <span>{branchInfo.instagram}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PromoBanner onSeeMenu={onSeeMenu} />
    </>
  );
}