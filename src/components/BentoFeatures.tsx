import { Flame, Leaf, Truck, Award } from 'lucide-react';

const features = [
  { icon: Flame, title: 'على الفحم', desc: 'طعم مدخن أصلي في كل مشوية', span: 'md:col-span-2' },
  { icon: Leaf, title: 'طازج كل يوم', desc: 'مكونات مختارة بعناية', span: '' },
  { icon: Truck, title: 'توصيل سريع', desc: 'لحد بابك', span: '' },
  { icon: Award, title: 'منيو متكامل', desc: 'سندوتشات · ميكسات · برجر · حلو', span: 'md:col-span-2' },
];

export default function BentoFeatures() {
  return (
    <section className="bg-[#F0FDFA] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0891B2]">ليه قطاميطو؟</span>
          <h2 className="mt-2 text-3xl font-black text-[#134E4A] sm:text-4xl">كل حاجة على مزاجك</h2>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className={`rounded-3xl border border-[#CCFBF1] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#0891B2]/40 hover:shadow-lg hover:shadow-[#0891B2]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${f.span}`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0891B2]/10 text-[#0891B2]">
                <f.icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-black text-[#134E4A]">{f.title}</h3>
              <p className="mt-1 text-sm text-[#475569]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}