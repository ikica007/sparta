import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageId, SiteContent } from '../data/spartaData';
import { TeamLogo } from '../components/TeamLogo';
import { ScrollReveal } from '../components/MotionPrimitives';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface TeamsPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

type TeamFilter = string;

export function TeamsPage({ content, onNavigate }: TeamsPageProps) {
  const [filter, setFilter] = useState<TeamFilter>('all');
  const TEAMS = content.teams.items;

  const filteredTeams = filter === 'all' ? TEAMS : TEAMS.filter((t) => t.id === filter);

  const filterButtons: { id: TeamFilter; label: string }[] = [
    { id: 'all', label: 'Svi timovi' },
    ...TEAMS.map((team) => ({ id: team.id, label: team.name })),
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
              {content.teams.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
              {content.teams.lead}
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
                className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-10 flex flex-col md:flex-row gap-6 md:gap-10"
              >
                <TeamLogo src={team.image} name={team.name} size={content.teams.logoSize} />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C] break-words">
                      {team.name}
                    </h2>
                    {(team.description || team.summary) && (
                      <p className="mt-4 text-base text-zinc-600 leading-relaxed whitespace-pre-line">
                        {team.description || team.summary}
                      </p>
                    )}

                    {(team.capabilities.some(Boolean) || team.equipment.some(Boolean)) && (
                      <div className="mt-6 pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-zinc-700">
                        {[
                          { label: 'Zadaci', list: team.capabilities.filter(Boolean) },
                          { label: 'Oprema', list: team.equipment.filter(Boolean) },
                        ]
                          .filter((group) => group.list.length > 0)
                          .map((group) => (
                            <div key={group.label}>
                              <p className="font-semibold text-[#0B0B0C] mb-2">{group.label}</p>
                              <ul className="space-y-1.5 text-zinc-600">
                                {group.list.map((entry, i) => (
                                  <li key={`${entry}-${i}`}>{entry}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                      </div>
                    )}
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
