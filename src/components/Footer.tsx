import { Phone, Instagram } from 'lucide-react';
import { branchInfo } from '../data/menu';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--brand-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)]">
                <span className="text-2xl font-black text-white">ق</span>
              </div>
              <div>
                <div className="text-2xl font-black">{branchInfo.name}</div>
                <div className="text-xs tracking-[0.25em] text-[var(--brand-gold)]">{branchInfo.nameEn}</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{branchInfo.tagline} — سندوتشات وميكسات وبطاطس وبرجر وحلويات على مزاجك.</p>
          </div>

          <div>
            <h4 className="mb-4 text-base font-black">تواصل معنا</h4>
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
            <h4 className="mb-4 text-base font-black">مواعيد العمل</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex justify-between gap-3"><span>السبت – الخميس</span><span className="font-bold text-[var(--brand-gold)]">١٢ ظهراً – ٢ صباحاً</span></li>
              <li className="flex justify-between gap-3"><span>الجمعة</span><span className="font-bold text-[var(--brand-gold)]">٢ ظهراً – ٣ صباحاً</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {branchInfo.name} — جميع الحقوق محفوظة.</span>
          <span>صُنع بحب لكل قطمة</span>
        </div>
      </div>
    </footer>
  );
}