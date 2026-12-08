import { Phone, Instagram, Clock, MapPin } from 'lucide-react';
import { branchInfo } from '../data/menu';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#CCFBF1] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0891B2] text-lg font-black text-white">
                ق
              </span>
              <div className="min-w-0">
                <div className="text-lg font-black text-[#134E4A]">{branchInfo.name}</div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0891B2]">
                  {branchInfo.nameEn}
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {branchInfo.tagline} — سندوتشات وميكسات ومشويات وبرجر وحلويات على مزاجك.
            </p>
          </div>

          <div className="min-w-0">
            <h3 className="mb-3 text-sm font-black uppercase tracking-wide text-[#134E4A]">تواصل معنا</h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href={`tel:${branchInfo.phone}`}
                  className="flex items-center gap-2 font-semibold tabular-nums transition hover:text-[#0891B2]"
                >
                  <Phone size={14} className="shrink-0 text-[#0891B2]" aria-hidden="true" /> {branchInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${branchInfo.phone2}`}
                  className="flex items-center gap-2 font-semibold tabular-nums transition hover:text-[#0891B2]"
                >
                  <Phone size={14} className="shrink-0 text-[#0891B2]" aria-hidden="true" /> {branchInfo.phone2}
                </a>
              </li>
              <li>
                <a
                  href={branchInfo.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-semibold transition hover:text-[#0891B2]"
                >
                  <Instagram size={14} className="shrink-0 text-[#0891B2]" aria-hidden="true" /> {branchInfo.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="mb-3 text-sm font-black uppercase tracking-wide text-[#134E4A]">مواعيد العمل</h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <Clock size={13} className="text-[#0891B2]" aria-hidden="true" /> السبت – الخميس
                </span>
                <span className="whitespace-nowrap font-bold text-[#134E4A]">١٢ ظ – ٢ ص</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <Clock size={13} className="text-[#0891B2]" aria-hidden="true" /> الجمعة
                </span>
                <span className="whitespace-nowrap font-bold text-[#134E4A]">٢ ظ – ٣ ص</span>
              </li>
              <li className="flex items-center gap-2 pt-1 text-xs">
                <MapPin size={12} className="shrink-0" aria-hidden="true" /> الإسكندرية · مصر
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#CCFBF1] pt-5 text-xs text-[#475569] sm:flex-row">
          <span>© {new Date().getFullYear()} {branchInfo.name} — جميع الحقوق محفوظة.</span>
          <span>صُنع بحب لكل قطمة</span>
        </div>
      </div>
    </footer>
  );
}