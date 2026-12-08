import { Flame, Leaf, Users, Award } from 'lucide-react';
import { branchInfo, heroImages } from '../data/menu';

export default function About() {
  return (
    <section className="bg-[#F0FDFA] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="min-w-0">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0891B2]">عننا</span>
            <h1 className="mt-2 text-3xl font-black text-[#134E4A] sm:text-4xl">حكاية {branchInfo.name}</h1>
            <p className="mt-4 leading-relaxed text-[#475569]">
              بدأنا في {branchInfo.name} بفكرة بسيطة: «{branchInfo.tagline}». كل سندوتش بنعمله بمكونات طازجة ومشوية على
              الفحم، وبنختار أسعار ترضيك عشان تقدر تطلب كل اللي بتحبه من غير ما تفكر.
            </p>
            <p className="mt-3 leading-relaxed text-[#475569]">
              من السندوتشات والميكسات، للمشويات والبرجر، لحد صاروخ قطاميطو بالحلو — كل قسم في المنيو اتعمل عشان يديك
              تجربة مختلفة.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border-4 border-[#0891B2] shadow-lg shadow-[#0891B2]/20">
            <img
              src={heroImages.side}
              alt="ميكسات قطاميطو"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              width={1280}
              height={960}
            />
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Flame, title: 'مشوي على الفحم', desc: 'طعم أصلي' },
            { icon: Leaf, title: 'مكونات طازجة', desc: 'كل يوم' },
            { icon: Users, title: 'خدمة عملاء', desc: 'دائماً جاهزين' },
            { icon: Award, title: 'جودة مضمونة', desc: 'في كل طلب' },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-[#CCFBF1] bg-white p-5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0891B2]/10 text-[#0891B2]">
                <f.icon size={20} aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-base font-black text-[#134E4A]">{f.title}</h2>
              <p className="text-sm text-[#475569]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}