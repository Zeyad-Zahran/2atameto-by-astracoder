import { branchInfo } from '../data/menu';

const features = [
  { title: 'على الفحم', desc: 'طعم مدخن أصلي' },
  { title: 'طازج كل يوم', desc: 'مكونات مختارة بعناية' },
  { title: 'توصيل سريع', desc: 'لحد بابك' },
];

export default function PromoBanner() {
  return (
    <section id="about" className="relative overflow-hidden bg-[var(--brand-red)] py-16 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '26px 26px' }}
        />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold tracking-widest">{branchInfo.instagram}</span>
        <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl" style={{ fontFamily: 'Cairo' }}>
          «{branchInfo.tagline}»
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          في قطاميطو كل قطمة محضّرة على الفحم بجودة عالية وسعر يرضيك — من الفراخ واللحوم والحواشي، لسندوتشات الحلو المخبوزة والكريمات المنزلية.
        </p>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
              <div className="text-lg font-black">{f.title}</div>
              <div className="text-sm text-white/80">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}