import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  MISSION_GOALS,
  ORG_INFO,
  PageId,
  TEAMS,
} from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { ContactForm } from '../components/ContactForm';
import { ParallaxFrame, ScrollReveal } from '../components/MotionPrimitives';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface HomePageProps {
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* 1. Minimalist Hero: SPARTA Helmet Logo + Organization Title */}
      <section className="bg-white text-[#0B0B0C] border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_CLEAN }}
            className="w-52 h-52 sm:w-64 sm:h-64"
          >
            <SpartaImage
              src={ORG_INFO.logoUrl}
              alt="SPARTA Crna Gora — zvanični grb i kaciga"
              className="w-full h-full object-contain"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_CLEAN }}
            className="font-display uppercase tracking-tight text-[#0B0B0C] mt-8 leading-[1.02]"
            style={{ fontSize: 'clamp(2rem, 4.6vw, 3.75rem)' }}
          >
            Humanitarna organizacija
            <span className="block mt-1">SPARTA Crna Gora</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_CLEAN }}
            className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed"
          >
            Pružanje prve pomoći tokom i nakon elementarnih nepogoda, obuke građana za
            reagovanje u vanrednim situacijama i podrška zajednicama širom Crne Gore.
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B0B0C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <span>Naša misija</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontakt', 'Prijava za volontiranje')}
              className="inline-flex items-center px-7 py-3.5 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:border-[#0B0B0C] transition-colors cursor-pointer"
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
                Naša misija
              </h2>
              <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
                Dobrovoljno udruženje „Humanitarna organizacija SPARTA Crna Gora“ osnovano je u
                Bijelom Polju kao prva organizacija ovog tipa u Crnoj Gori. Posvećeni smo
                obučavanju građana, opremanju terenskih jedinica i brzoj pomoći u kriznim
                situacijama.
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
                src="/media/field-rafting-team.jpg"
                alt="SPARTA tim na rijeci tokom vježbe spašavanja"
                className="aspect-[16/10] rounded-2xl bg-zinc-200"
              />
            </ScrollReveal>
          </div>

          {/* Tidy 6 Goals List */}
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
        </div>
      </section>

      {/* 3. Clean Teams Section */}
      <section className="bg-white py-20 sm:py-28 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
                Specijalizovani timovi
              </h2>
              <p className="mt-2 text-base text-zinc-600">
                Tri operativne jedinice spremne za reagovanje u svakoj situaciji.
              </p>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAMS.map((team, idx) => (
              <ScrollReveal key={team.id} delay={idx * 0.08}>
                <article
                  onClick={() => onNavigate('timovi')}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100">
                    <SpartaImage
                      src={team.image}
                      alt={team.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-display text-xl uppercase text-[#0B0B0C] mt-5">
                    {team.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {team.summary}
                  </p>
                </article>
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
                Slike i snimci sa terena
              </h2>
              <p className="mt-2 text-base text-zinc-400">
                Prikaz obuka, terenskih vježbi i humanitarnih akcija.
              </p>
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
            <ScrollReveal>
              <button
                type="button"
                onClick={() => onNavigate('slike-i-snimci')}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 block cursor-pointer group"
              >
                <SpartaImage
                  src="/media/field-water-rescue.jpg"
                  alt="Spašavanje na vodi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('slike-i-snimci')}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 block cursor-pointer group"
              >
                <SpartaImage
                  src="/media/field-forest-patrol.jpg"
                  alt="Terenska patrola u šumi"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <button
                type="button"
                onClick={() => onNavigate('slike-i-snimci')}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 block cursor-pointer group"
              >
                <SpartaImage
                  src="/media/field-hoodie-team.jpg"
                  alt="Članovi SPARTA Crna Gora"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Clean Contact Section */}
      <section className="bg-[#F7F7F6] py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
                Kontakt
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                Javite nam se za volontiranje, zakazivanje obuke prve pomoći ili podršku u
                zajednici.
              </p>

              <div className="mt-8 space-y-3 text-sm text-zinc-700">
                <p>
                  <span className="text-zinc-500 block text-xs">Telefon</span>
                  <a href={ORG_INFO.phoneHref} className="font-semibold text-[#0B0B0C] tabular-nums">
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
              <ContactForm compact />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
