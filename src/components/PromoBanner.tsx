import { branchInfo } from '../data/menu';

const features = [
  { title: 'على الفحم', desc: 'طعم مدخن أصلي' },
  { title: 'طازج كل يوم', desc: 'مكونات مختارة بعناية' },
  { title: 'توصيل سريع', desc: 'لحد بابك' },
];

export default function PromoBanner() {
  return (
    <section id="about" className="border-y border-[var(--brand-red-dark)] bg-[var(--brand-red)] py-12 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-md border border-[var(--brand-gold)] bg-[rgba(240,165,0,0.18)] px-3 py-1 text-xs font-bold tracking-widest text-[var(--brand-gold)]">{branchInfo.instagram}</span>
        <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">«{branchInfo.tagline}»</h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-white/90">
          في قطاميطو كل قطمة محضّرة على الفحم بجودة عالية وسعر يرضيك — من الفراخ واللحوم والحواشي، لسندوتشات الحلو المخبوزة والكريمات المنزلية.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-lg border border-white/25 bg-white/10 p-4">
              <div className="text-base font-black text-[var(--brand-gold)]">{f.title}</div>
              <div className="text-sm text-white/85">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}