import { useState } from 'react';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import type { HumanitarianAction, PageId, SiteContent } from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { ScrollReveal } from '../components/MotionPrimitives';

interface ActionsPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, topic?: string) => void;
}

const LONG_TEXT = 260;

function ActionPhotos({ action }: { action: HumanitarianAction }) {
  const images = action.images.filter(Boolean);
  const [active, setActive] = useState(0);
  if (images.length === 0) return null;
  const current = images[Math.min(active, images.length - 1)];
  const label = action.title || 'Humanitarna akcija';

  return (
    <div>
      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-200">
        <SpartaImage key={current} src={current} alt={label} className="w-full h-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              aria-label={`${label} — slika ${i + 1}`}
              aria-pressed={src === current}
              onClick={() => setActive(i)}
              className={`w-14 h-14 rounded-lg overflow-hidden border-2 cursor-pointer transition-colors ${
                src === current ? 'border-[#0B0B0C]' : 'border-transparent hover:border-zinc-400'
              }`}
            >
              <SpartaImage src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ActionMeta({ action }: { action: HumanitarianAction }) {
  if (!action.date && !action.location) return null;
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-zinc-500">
      {action.date && (
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="w-4 h-4 shrink-0" />
          {action.date}
        </span>
      )}
      {action.location && (
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-4 h-4 shrink-0" />
          {action.location}
        </span>
      )}
    </p>
  );
}

function ActionText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  if (!text) return null;
  const isLong = text.length > LONG_TEXT;
  return (
    <div>
      <p
        className={`text-base text-zinc-600 leading-relaxed whitespace-pre-line break-words ${
          isLong && !open ? 'line-clamp-4' : ''
        }`}
      >
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-2 text-sm font-semibold text-[#0B0B0C] underline underline-offset-4 cursor-pointer"
        >
          {open ? 'Prikaži manje' : 'Pročitaj više'}
        </button>
      )}
    </div>
  );
}

export function ActionsPage({ content, onNavigate }: ActionsPageProps) {
  const { actions } = content;
  const items = actions.items.filter(
    (a) => a.title.trim() || a.description.trim() || a.images.some(Boolean)
  );
  const current = items.filter((a) => a.status === 'aktuelna');
  const past = items.filter((a) => a.status === 'zavrsena');

  return (
    <div>
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <ScrollReveal>
            <h1
              className="font-display uppercase tracking-tight text-[#0B0B0C] max-w-4xl leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
            >
              {actions.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
              {actions.lead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F7F6] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
            {actions.currentTitle}
          </h2>

          {current.length === 0 ? (
            <div className="mt-8 bg-white rounded-2xl border border-zinc-200 p-7 sm:p-10">
              <p className="text-base text-zinc-600 max-w-xl">
                Trenutno nema aktivnih akcija. Ako želite da pomognete ili da predložite akciju,
                javite nam se.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <span>Kontaktiraj nas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {current.map((action) => {
                const hasPhotos = action.images.some(Boolean);
                return (
                  <ScrollReveal key={action.id}>
                    <article className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {hasPhotos && (
                        <div className="lg:col-span-5">
                          <ActionPhotos action={action} />
                        </div>
                      )}
                      <div className={hasPhotos ? 'lg:col-span-7' : 'lg:col-span-12'}>
                        <span className="inline-flex px-3 py-1 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold">
                          U toku
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C] mt-4 mb-3 break-words">
                          {action.title}
                        </h3>
                        <ActionMeta action={action} />
                        <div className="mt-5">
                          <ActionText text={action.description} />
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate('kontakt', action.title || undefined)}
                          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                          <span>Uključi se</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
              {actions.pastTitle}
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {past.map((action, idx) => (
                <ScrollReveal key={action.id} delay={Math.min(idx, 6) * 0.04}>
                  <article>
                    <ActionPhotos action={action} />
                    <h3 className="font-display text-xl uppercase text-[#0B0B0C] mt-5 mb-2 break-words">
                      {action.title}
                    </h3>
                    <ActionMeta action={action} />
                    <div className="mt-3">
                      <ActionText text={action.description} />
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
