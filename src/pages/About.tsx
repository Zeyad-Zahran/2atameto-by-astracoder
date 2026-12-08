import { branchInfo, heroImages } from '../data/menu';

const values = [
  { title: 'على الفحم', desc: 'طعم مدخن أصلي' },
  { title: 'طازج كل يوم', desc: 'مكونات مختارة بعناية' },
  { title: 'توصيل سريع', desc: 'لحد بابك' },
  { title: 'أسعار ترضيك', desc: 'أفضل قيمة' },
];

export default function AboutPage() {
  return (
    <section className="bg-[var(--color-bg)] py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-md border border-[var(--brand-gold-deep)] bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-bold tracking-[0.18em] text-[var(--brand-gold-deep)]">عننا</span>
          <h2 className="mt-3 text-3xl font-black text-[var(--color-fg)] sm:text-4xl">
            حكاية <span className="text-[var(--brand-red)]">{branchInfo.name}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--color-muted-fg)]">
            «{branchInfo.tagline}» — بدأنا في قلب المنيو المصري، كل قطمة بنعملها بحب على الفحم، من الفراخ واللحوم والحواشي، لسندوتشات الحلو المخبوزة والكريمات المنزلية.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-white p-2 shadow-[0_2px_0_0_var(--color-border-strong)]">
            <img src={heroImages.card} alt="قطاميطو حلو" className="aspect-video w-full rounded-lg object-cover" loading="lazy" />
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {values.map((v) => (
              <div key={v.title} className="fl-card p-4">
                <div className="text-sm font-black text-[var(--brand-red)]">{v.title}</div>
                <div className="mt-1 text-sm text-[var(--color-muted-fg)]">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="fl-card mt-10 p-6 text-center">
          <h3 className="text-lg font-black text-[var(--color-fg)]">تواصل معنا</h3>
          <p className="mt-2 text-sm text-[var(--color-muted-fg)]">اتصل بنا: {branchInfo.phone} — {branchInfo.phone2}</p>
          <a href={`https://wa.me/2${branchInfo.phone}`} target="_blank" rel="noreferrer" className="fl-btn mt-4">اطلب على واتساب</a>
        </div>
      </div>
    </section>
  );
}