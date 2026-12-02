import { ArrowRight } from 'lucide-react';
import type { PageId, SiteContent } from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { ParallaxFrame, ScrollReveal } from '../components/MotionPrimitives';

interface AboutPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, teamTopic?: string) => void;
}

export function AboutPage({ content, onNavigate }: AboutPageProps) {
  const ABOUT_COPY = content.about;
  const ORG_INFO = content.orgInfo;
  return (
    <div>
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <ScrollReveal>
            <h1
              className="font-display uppercase tracking-tight text-[#0B0B0C] max-w-4xl leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
            >
              {ABOUT_COPY.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
              {ABOUT_COPY.intro}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F7F6] py-16 sm:py-24 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
                <ScrollReveal key={idx} delay={0.05 * idx}>
                  <p className="text-base text-zinc-700 leading-relaxed whitespace-pre-line">{paragraph}</p>
                </ScrollReveal>
              ))}

              <div className="pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ABOUT_COPY.values.map((val, idx) => (
                  <ScrollReveal key={`${val.title}-${idx}`} delay={0.05 * idx}>
                    <h3 className="font-semibold text-base text-[#0B0B0C]">{val.title}</h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{val.description}</p>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal className="bg-white rounded-2xl border border-zinc-200 p-8 text-center">
                <div className="w-44 h-44 mx-auto">
                  <SpartaImage
                    src={ORG_INFO.logoUrl}
                    alt="Grb SPARTA Crna Gora"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="font-display text-lg uppercase text-[#0B0B0C] mt-4">
                  {ORG_INFO.shortName}
                </p>
                <p className="text-sm text-zinc-500 mt-1">{ORG_INFO.city}</p>
              </ScrollReveal>

              <ParallaxFrame
                src={ABOUT_COPY.image}
                alt={ORG_INFO.fullName}
                className="aspect-[16/10] rounded-2xl bg-zinc-200"
              />
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('misija')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <span>Naša misija</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontakt', 'Prijava za volontiranje')}
              className="inline-flex items-center px-6 py-3 rounded-full border border-zinc-300 bg-white text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:border-[#0B0B0C] transition-colors cursor-pointer"
            >
              Kontakt
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
