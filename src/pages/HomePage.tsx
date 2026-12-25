import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { isSafeMediaUrl, whatsAppUrl, type PageId, type SiteContent } from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { ContactForm } from '../components/ContactForm';
import { FriendsSection } from '../components/FriendsSection';
import { TeamLogo } from '../components/TeamLogo';
import { ParallaxFrame, ScrollReveal } from '../components/MotionPrimitives';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface HomePageProps {
  content: SiteContent;
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

export function HomePage({ content, onNavigate }: HomePageProps) {
  const { orgInfo, home } = content;
  const ORG_INFO = orgInfo;
  const MISSION_GOALS = content.mission.goals;
  const TEAMS = content.teams.items;
  const [failedPhoto, setFailedPhoto] = useState('');
  const hasPhoto = isSafeMediaUrl(home.heroBackground) && home.heroBackground !== failedPhoto;
  const previewAlts = ['Sa terena', 'Terenska aktivnost', 'Članovi SPARTA Crna Gora'];
  return (
    <div>
      {/* 1. Hero: fotografija u pozadini + logo na sredini */}
      <section
        className={`relative overflow-hidden border-b border-zinc-200 ${
          hasPhoto ? 'bg-[#0B0B0C] text-white' : 'bg-white text-[#0B0B0C]'
        }`}
      >
        {hasPhoto && (
          <div className="absolute inset-0" aria-hidden="true">
            <motion.img
              key={home.heroBackground}
              src={home.heroBackground}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE_CLEAN }}
              onError={() => setFailedPhoto(home.heroBackground)}
              className="w-full h-full object-cover object-center"
            />
            {/* Zatamnjenje: tekst ostaje čitljiv i preko svijetlih fotografija */}
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          </div>
        )}

        <div
          className={`relative max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 flex flex-col items-center justify-center text-center ${
            hasPhoto ? 'min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-72px)]' : ''
          }`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_CLEAN }}
            className={
              hasPhoto
                ? 'w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-white overflow-hidden flex items-center justify-center shadow-2xl'
                : 'w-52 h-52 sm:w-64 sm:h-64'
            }
          >
            <SpartaImage
              src={ORG_INFO.logoUrl}
              alt="SPARTA Crna Gora — zvanični grb i kaciga"
              className={hasPhoto ? 'w-[76%] h-[76%] object-contain' : 'w-full h-full object-contain'}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_CLEAN }}
            className="font-display uppercase tracking-tight mt-8 leading-[1.02]"
            style={{ fontSize: 'clamp(1.75rem, 4.6vw, 3.5rem)' }}
          >
            {home.heroTitleTop}
            {home.heroTitleBottom && (
              <span className="block mt-1">{home.heroTitleBottom}</span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_CLEAN }}
            className={`mt-5 text-base sm:text-lg max-w-2xl leading-relaxed ${
              hasPhoto ? 'text-zinc-100' : 'text-zinc-600'
            }`}
          >
            {home.heroLead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_CLEAN }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('misija')}
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                hasPhoto
                  ? 'bg-white text-[#0B0B0C] hover:bg-zinc-200'
                  : 'bg-[#0B0B0C] text-white hover:bg-zinc-800'
              }`}
            >
              <span>Naša misija</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontakt', 'Prijava za volontiranje')}
              className={`inline-flex items-center px-7 py-3.5 rounded-full border text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                hasPhoto
                  ? 'border-white/70 text-white hover:bg-white hover:text-[#0B0B0C]'
                  : 'border-zinc-300 text-[#0B0B0C] hover:border-[#0B0B0C]'
              }`}
            >
              Kontaktiraj nas
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Clean About & Mission Section */}
      <section className="bg-[#F7F7F6] py-20 sm:py-28 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal className="lg:col-span-6">
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
                {home.missionTitle}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed whitespace-pre-line">
                {home.missionText}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('o-organizaciji')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0C] hover:opacity-70 transition-opacity cursor-pointer"
                >
                  <span>Više o organizaciji</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-6">
              <ParallaxFrame
                src={home.missionImage}
                alt={home.missionTitle}
                className="aspect-[16/10] rounded-2xl bg-zinc-200"
              />
            </ScrollReveal>
          </div>

          {/* Tidy 6 Goals List */}
          {home.goalsVisible && MISSION_GOALS.length > 0 && (
          <div className="mt-16 pt-12 border-t border-zinc-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {MISSION_GOALS.map((goal, idx) => (
              <ScrollReveal key={goal.number} delay={idx * 0.05}>
                <span className="font-display text-xl text-zinc-400 tabular-nums">
                  {goal.number}
                </span>
                <h3 className="font-semibold text-lg text-[#0B0B0C] mt-1">
                  {goal.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {goal.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* 3. Clean Teams Section */}
      <section className="bg-white py-20 sm:py-28 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
                {home.teamsTitle}
              </h2>
              <p className="mt-2 text-base text-zinc-600">{home.teamsLead}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('timovi')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0C] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>Svi timovi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAMS.map((team, idx) => (
              <ScrollReveal key={team.id} delay={idx * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigate('timovi')}
                  className="h-full w-full text-left rounded-2xl border border-zinc-200 p-6 flex flex-col items-start hover:border-[#0B0B0C] transition-colors cursor-pointer"
                >
                  <TeamLogo src={team.image} name={team.name} size={content.teams.logoSize} />
                  <h3 className="font-display text-xl uppercase text-[#0B0B0C] mt-5 break-words">
                    {team.name}
                  </h3>
                  {team.summary && (
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{team.summary}</p>
                  )}
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clean Field Media Showcase */}
      <section className="bg-[#0B0B0C] text-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
                {home.mediaTitle}
              </h2>
              <p className="mt-2 text-base text-zinc-400">{home.mediaLead}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('slike-i-snimci')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <span>Otvori galeriju</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {home.mediaPreview.filter(Boolean).slice(0, 3).map((src, idx) => (
              <ScrollReveal key={`${src}-${idx}`} delay={idx * 0.07}>
                <button
                  type="button"
                  onClick={() => onNavigate('slike-i-snimci')}
                  className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 block cursor-pointer group"
                >
                  <SpartaImage
                    src={src}
                    alt={previewAlts[idx] || home.mediaTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Prijatelji organizacije */}
      <FriendsSection content={content} />

      {/* 6. Clean Contact Section */}
      <section className="bg-[#F7F7F6] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
                {home.contactTitle}
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">{home.contactLead}</p>

              <div className="mt-8 space-y-3 text-sm text-zinc-700">
                <p>
                  <span className="text-zinc-500 block text-xs">Telefon / WhatsApp</span>
                  <a
                    href={whatsAppUrl(ORG_INFO.phoneHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B0B0C] tabular-nums hover:underline underline-offset-4"
                  >
                    {ORG_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-zinc-500 block text-xs">Email</span>
                  <a href={`mailto:${ORG_INFO.email}`} className="font-semibold text-[#0B0B0C]">
                    {ORG_INFO.email}
                  </a>
                </p>
                <p>
                  <span className="text-zinc-500 block text-xs">Sjedište</span>
                  <span className="font-semibold text-[#0B0B0C]">{ORG_INFO.city}</span>
                </p>
                <p>
                  <span className="text-zinc-500 block text-xs">Radno vrijeme</span>
                  <span className="font-semibold text-[#0B0B0C]">{ORG_INFO.hours}</span>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-7">
              <ContactForm
                compact
                phoneHref={orgInfo.phoneHref}
                email={orgInfo.email}
                extraTopics={TEAMS.map((t) => t.name)}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
