import { Phone, Instagram } from 'lucide-react';
import { branchInfo } from '../data/menu';

export default function Footer() {
  return (
    <footer id="contact" className="border-t-2 border-[var(--brand-gold-deep)] bg-[var(--brand-dark)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--brand-gold-deep)] bg-[var(--brand-red)]">
                <span className="text-xl font-black text-white">ق</span>
              </div>
              <div>
                <div className="text-xl font-black">{branchInfo.name}</div>
                <div className="text-[10px] tracking-[0.25em] text-[var(--brand-gold)]">{branchInfo.nameEn}</div>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{branchInfo.tagline} — سندوتشات وميكسات على الفحم وبرجر وحلويات على مزاجك.</p>
          </div>

          <div>
            <h4 className="mb-3 text-base font-black text-[var(--brand-gold)]">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href={`tel:${branchInfo.phone}`} className="flex items-center gap-2 hover:text-[var(--brand-gold)]">
                  <Phone size={16} aria-hidden="true" /> {branchInfo.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${branchInfo.phone2}`} className="flex items-center gap-2 hover:text-[var(--brand-gold)]">
                  <Phone size={16} aria-hidden="true" /> {branchInfo.phone2}
                </a>
              </li>
              <li>
                <a href={branchInfo.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[var(--brand-gold)]">
                  <Instagram size={16} aria-hidden="true" /> {branchInfo.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-base font-black text-[var(--brand-gold)]">مواعيد العمل</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex justify-between gap-3"><span>السبت – الخميس</span><span className="font-bold text-[var(--brand-gold)]">١٢ ظهراً – ٢ صباحاً</span></li>
              <li className="flex justify-between gap-3"><span>الجمعة</span><span className="font-bold text-[var(--brand-gold)]">٢ ظهراً – ٣ صباحاً</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {branchInfo.name} — جميع الحقوق محفوظة.</span>
          <span>صُنع بحب لكل قطمة</span>
        </div>
      </div>
    </footer>
  );
}