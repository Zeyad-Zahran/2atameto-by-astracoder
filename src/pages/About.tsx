import { branchInfo, heroImages } from '../data/menu';

const values = [
  { title: 'على الفحم', desc: 'طعم مدخن أصلي' },
  { title: 'طازج كل يوم', desc: 'مكونات مختارة بعناية' },
  { title: 'توصيل سريع', desc: 'لحد بابك' },
  { title: 'أسعار ترضيك', desc: 'أفضل قيمة' },
];

export default function AboutPage() {
  return (
    <section className="bg-[var(--color-bg)] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[var(--color-primary)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">عننا</span>
          <h2 className="mt-3 text-4xl font-black text-[var(--color-fg)] sm:text-5xl">
            حكاية <span className="text-[var(--color-primary)]">{branchInfo.name}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--color-muted-fg)]">
            «{branchInfo.tagline}» — بدأنا في قلب المنيو المصري، كل قطمة بنعملها بحب على الفحم، من الفراخ واللحوم والحواشي، لسندوتشات الحلو المخبوزة والكريمات المنزلية.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <div className="soft-card overflow-hidden p-0">
            <img src={heroImages.card} alt="قطاميطو حلو" className="aspect-video w-full object-cover" loading="lazy" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="soft-card p-5">
                <div className="text-base font-black text-[var(--color-fg)]">{v.title}</div>
                <div className="mt-1 text-sm text-[var(--color-muted-fg)]">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 soft-card p-6 text-center">
          <h3 className="text-xl font-black text-[var(--color-fg)]">تواصل معنا</h3>
          <p className="mt-2 text-sm text-[var(--color-muted-fg)]">اتصل بنا: {branchInfo.phone} — {branchInfo.phone2}</p>
          <a href={`https://wa.me/2${branchInfo.phone}`} target="_blank" rel="noreferrer" className="btn-primary mt-4">اطلب على واتساب</a>
        </div>
      </div>
    </section>
  );
}