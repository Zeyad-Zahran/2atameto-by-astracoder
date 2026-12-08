import Hero from '../components/Hero';
import BentoFeatures from '../components/BentoFeatures';
import PromoBanner from '../components/PromoBanner';
import { heroImages, branchInfo } from '../data/menu';
import { ArrowLeft } from 'lucide-react';

export default function Home({ onOrder, onSeeMenu }: { onOrder: () => void; onSeeMenu: () => void }) {
  return (
    <>
      <Hero onOrder={onOrder} />
      <BentoFeatures />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border-4 border-[#D7263D] shadow-xl shadow-[#D7263D]/20">
              <img src={heroImages.card} alt="برجر قطاميطو" className="aspect-[4/5] w-full object-cover" loading="lazy" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B21E32]">الأكثر طلباً</span>
              <h2 className="mt-2 text-3xl font-black text-[#1A1A1A] sm:text-4xl">البرجر والحلو على قمة القائمة</h2>
              <p className="mt-3 leading-relaxed text-[#5C4F45]">
                من السماش برجر المشوي على الفحم، لصاروخ قطاميطو بالشوكولاتة والبستاشيو — كل حاجة محضّرة طازة عشان تدوق أحلى قطمة.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['سماش برجر', 'صرخة حلو', 'ميكسات فحم'].map((t) => (
                  <span key={t} className="rounded-full border border-[#E4D9C9] bg-[#FAF7F2] px-3 py-1 text-xs font-bold text-[#5C4F45]">{t}</span>
                ))}
              </div>
              <button
                onClick={onSeeMenu}
                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D7263D] px-6 py-3 font-black text-white shadow-lg shadow-[#D7263D]/35 transition hover:bg-[#B21E32]"
              >
                شوف المنيو كامل
                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </button>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#5C4F45]">
                <span className="font-bold tabular-nums text-[#1A1A1A]">{branchInfo.phone}</span>
                <span className="text-[#E4D9C9]">·</span>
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