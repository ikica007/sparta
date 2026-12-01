import { ArrowRight } from 'lucide-react';
import { MISSION_GOALS, PageId } from '../data/spartaData';
import { ParallaxFrame, ScrollReveal } from '../components/MotionPrimitives';

interface MissionPageProps {
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

export function MissionPage({ onNavigate }: MissionPageProps) {
  return (
    <div>
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <ScrollReveal>
            <h1
              className="font-display uppercase tracking-tight text-[#0B0B0C] max-w-4xl leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
            >
              Naša misija i ciljevi
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed">
              Djelujemo preventivno prije nepogoda, operativno tokom vanrednih situacija i
              solidarno u periodu oporavka zajednice.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F7F6] py-16 sm:py-24 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {MISSION_GOALS.map((goal, idx) => (
              <ScrollReveal
                key={goal.number}
                delay={idx * 0.05}
                className="border-t border-zinc-300 pt-6"
              >
                <span className="font-display text-2xl text-zinc-400 tabular-nums">
                  {goal.number}
                </span>
                <h2 className="font-display text-xl uppercase text-[#0B0B0C] mt-3">
                  {goal.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {goal.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-5">
              <h2 className="font-display text-3xl uppercase text-[#0B0B0C]">
                Od obuke do terenske akcije
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                Kroz zajedničke vježbe sa srodnim organizacijama u zemlji i regionu, članovi
                SPARTA Crna Gora usavršavaju postupke za požare, poplave i nepristupačne terene.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('timovi')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <span>Timovi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('kontakt', 'Obuka iz prve pomoći')}
                  className="inline-flex items-center px-6 py-3 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:border-[#0B0B0C] transition-colors cursor-pointer"
                >
                  Zakaži obuku
                </button>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <ParallaxFrame
                src="/media/field-fire-hose.jpg"
                alt="Protivpožarna obuka"
                className="aspect-[3/4] rounded-2xl bg-zinc-100"
              />
              <div className="space-y-4">
                <ParallaxFrame
                  src="/media/field-water-rescue.jpg"
                  alt="Spašavanje na vodi"
                  className="aspect-[4/3] rounded-2xl bg-zinc-100"
                />
                <ParallaxFrame
                  src="/media/field-forest-patrol.jpg"
                  alt="Terenska patrola"
                  className="aspect-[4/3] rounded-2xl bg-zinc-100"
                  imgClassName="object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
