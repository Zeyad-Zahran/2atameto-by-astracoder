import { ArrowLeft, Instagram } from 'lucide-react';
import { branchInfo } from '../data/menu';

export default function PromoBanner({ onSeeMenu }: { onSeeMenu: () => void }) {
  return (
    <section className="bg-[#1A1A1A] py-14 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <a
          href={branchInfo.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1 text-xs font-bold tracking-wider transition hover:bg-white/25"
        >
          <Instagram size={12} aria-hidden="true" />
          {branchInfo.instagram}
        </a>
        <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
          «<span className="text-[#FFD9A0]">{branchInfo.tagline}</span>»
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-white/90">
          جاهز تطلب؟ كل اللي بتحبه على منيو قطاميطو — اطلب دلوقتي وحنوصلك لحد بابك.
        </p>
        <button
          onClick={onSeeMenu}
          className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-[#D7263D] px-7 py-3.5 text-base font-black text-white shadow-lg shadow-[#D7263D]/35 transition hover:-translate-y-0.5 hover:bg-[#B21E32]"
        >
          ابدأ الطلب
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}