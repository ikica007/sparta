import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { NAV_ITEMS, ORG_INFO, PageId } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';
import { ScrollReveal } from './MotionPrimitives';

interface MapAndFooterProps {
  onNavigate: (page: PageId) => void;
}

export function MapAndFooter({ onNavigate }: MapAndFooterProps) {
  return (
    <div className="mt-auto">
      {/* Minimalist Bottom Google Map Section */}
      <section
        aria-label="Google mapa i lokacija organizacije"
        className="bg-white border-t border-zinc-200"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
                  Lokacija · Bijelo Polje
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  {ORG_INFO.city} · {ORG_INFO.hours}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={ORG_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Otvori u Google Mapama</span>
                </a>
                <a
                  href={ORG_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:border-[#0B0B0C] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigacija</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 h-[360px] sm:h-[420px]">
              <iframe
                title="Google mapa — SPARTA Crna Gora, Bijelo Polje"
                src={ORG_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Clean Minimalist Footer */}
      <footer className="bg-[#0B0B0C] text-zinc-400">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-zinc-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shrink-0 overflow-hidden">
                <SpartaImage
                  src={ORG_INFO.logoUrl}
                  alt="SPARTA Crna Gora logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base uppercase text-white">
                  {ORG_INFO.fullName}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">{ORG_INFO.slogan}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} {ORG_INFO.fullName} · {ORG_INFO.city}</p>
            <div className="flex items-center gap-5">
              <a
                href={ORG_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={ORG_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
