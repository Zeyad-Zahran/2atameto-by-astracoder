import { ArrowLeft, Phone, Sparkles, Star } from 'lucide-react';
import { branchInfo, heroImages } from '../data/menu';

export default function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF] to-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-300/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D2FE] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F46E5]">
              <Sparkles size={12} aria-hidden="true" />
              {branchInfo.taglineEn}
            </span>

            <h1 className="mt-5 text-5xl font-bold leading-none text-[#312E81] sm:text-6xl lg:text-7xl">
              {branchInfo.name}
              <span className="mt-3 block text-2xl font-semibold text-[#4F46E5] sm:text-3xl">{branchInfo.tagline}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#475569] lg:mx-0">
              سندوتشات، ميكسات، مشويات على الفحم، برجر وحلويات — بمكونات طازجة وأسعار ترضيك.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                onClick={onOrder}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-300/60 transition hover:-translate-y-0.5 hover:bg-[#4338CA] hover:shadow-xl active:translate-y-0"
              >
                اطلب من المنيو
                <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </button>
              <a
                href={`tel:${branchInfo.phone}`}
                className="inline-flex items-center gap