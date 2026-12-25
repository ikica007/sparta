import { ExternalLink } from 'lucide-react';
import { whatsAppUrl, type SiteContent } from '../data/spartaData';
import { ContactForm } from '../components/ContactForm';
import { ScrollReveal } from '../components/MotionPrimitives';

interface ContactPageProps {
  content: SiteContent;
  defaultTopic?: string;
}

export function ContactPage({ content, defaultTopic }: ContactPageProps) {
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
              {content.contact.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
              {content.contact.lead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F7F6] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-zinc-200 p-7 space-y-4 text-sm">
                <div>
                  <span className="text-xs text-zinc-500 block">Telefon / WhatsApp</span>
                  <a
                    href={whatsAppUrl(ORG_INFO.phoneHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#0B0B0C] tabular-nums hover:underline underline-offset-4"
                  >
                    {ORG_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block">Email</span>
                  <a
                    href={`mailto:${ORG_INFO.email}`}
                    className="text-base font-semibold text-[#0B0B0C] break-all"
                  >
                    {ORG_INFO.email}
                  </a>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block">Lokacija</span>
                  <span className="text-base font-semibold text-[#0B0B0C]">{ORG_INFO.city}</span>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 block">Radno vrijeme</span>
                  <span className="text-base font-semibold text-[#0B0B0C]">{ORG_INFO.hours}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={ORG_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white border border-zinc-200 text-sm font-semibold text-[#0B0B0C] hover:border-[#0B0B0C] transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={ORG_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white border border-zinc-200 text-sm font-semibold text-[#0B0B0C] hover:border-[#0B0B0C] transition-colors"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-7">
              <ContactForm
                key={defaultTopic || 'default'}
                defaultTopic={defaultTopic}
                phoneHref={ORG_INFO.phoneHref}
                email={ORG_INFO.email}
                extraTopics={content.teams.items.map((t) => t.name)}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
