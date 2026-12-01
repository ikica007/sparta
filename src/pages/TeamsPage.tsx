import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageId, TEAMS, TeamUnit } from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { ScrollReveal } from '../components/MotionPrimitives';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface TeamsPageProps {
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

type TeamFilter = 'all' | TeamUnit['id'];

export function TeamsPage({ onNavigate }: TeamsPageProps) {
  const [filter, setFilter] = useState<TeamFilter>('all');

  const filteredTeams = filter === 'all' ? TEAMS : TEAMS.filter((t) => t.id === filter);

  const filterButtons: { id: TeamFilter; label: string }[] = [
    { id: 'all', label: 'Svi timovi' },
    { id: 'medicinski', label: 'Medicinski tim' },
    { id: 'poplave', label: 'Poplave i spašavanje' },
    { id: 'pozari', label: 'Evakuacija i požari' },
  ];

  return (
    <div>
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <ScrollReveal>
            <h1
              className="font-display uppercase tracking-tight text-[#0B0B0C] max-w-4xl leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
            >
              Specijalizovani timovi
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed">
              Tri operativne jedinice obučene za prvu pomoć, spašavanje na vodi i evakuaciju u
              uslovima požara.
            </p>

            <div className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#F7F7F6] border border-zinc-200">
              {filterButtons.map((btn) => {
                const active = filter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setFilter(btn.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0B0B0C] text-white'
                        : 'text-zinc-600 hover:text-[#0B0B0C]'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F7F6] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredTeams.map((team) => (
              <motion.article
                key={team.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE_CLEAN }}
                className="bg-white rounded-2xl border border-zinc-200 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full bg-zinc-100 overflow-hidden">
                  <SpartaImage
                    src={team.image}
                    alt={team.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
                      {team.name}
                    </h2>
                    <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                      {team.description}
                    </p>

                    <div className="mt-6 pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-zinc-700">
                      <div>
                        <p className="font-semibold text-[#0B0B0C] mb-2">Zadaci</p>
                        <ul className="space-y-1.5 text-zinc-600">
                          {team.capabilities.map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B0B0C] mb-2">Oprema</p>
                        <ul className="space-y-1.5 text-zinc-600">
                          {team.equipment.map((eq) => (
                            <li key={eq}>{eq}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-200 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigate('kontakt', team.name)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <span>Priključi se timu</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
