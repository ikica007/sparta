import { FormEvent, useState } from 'react';
import { MapPin, Navigation, ExternalLink, Lock, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, type OrgInfo, type PageId } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';
import { ScrollReveal } from './MotionPrimitives';

interface MapAndFooterProps {
  orgInfo: OrgInfo;
  hiddenPages: PageId[];
  onNavigate: (page: PageId) => void;
  adminToken: string | null;
  onAdminLoginSuccess: (token: string, email: string) => void;
}

export function MapAndFooter({
  orgInfo,
  hiddenPages,
  onNavigate,
  adminToken,
  onAdminLoginSuccess,
}: MapAndFooterProps) {
  const [showAdminBox, setShowAdminBox] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFooterAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      const statusRes = await fetch('/api/admin/status');
      const statusData = await statusRes.json();
      const endpoint = statusData.configured ? '/api/admin/login' : '/api/admin/setup';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Prijava nije uspjela.');
        return;
      }
      setPassword('');
      setShowAdminBox(false);
      onAdminLoginSuccess(data.token, data.email);
      onNavigate('admin');
    } catch {
      setAuthError('Greška pri povezivanju sa serverom.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-auto">
      <section
        aria-label="Google mapa i lokacija organizacije"
        className="bg-white border-t border-zinc-200"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
                  Lokacija · {orgInfo.city}
                </h2>
                <p className="text-sm text-zinc-600 mt-1">{orgInfo.hours}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={orgInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Otvori u Google Mapama</span>
                </a>
                <a
                  href={orgInfo.googleDirectionsUrl}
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
                title="Google mapa — SPARTA Crna Gora"
                src={orgInfo.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <footer className="bg-[#0B0B0C] text-zinc-400">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-zinc-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shrink-0 overflow-hidden">
                <SpartaImage
                  src={orgInfo.logoUrl}
                  alt="SPARTA Crna Gora logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base uppercase text-white">
                  {orgInfo.fullName}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">{orgInfo.slogan}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.filter((item) => !hiddenPages.includes(item.id)).map((item) => (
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
            <p>© {new Date().getFullYear()} {orgInfo.fullName} · {orgInfo.city}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={orgInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={orgInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => {
                  if (adminToken) {
                    onNavigate('admin');
                  } else {
                    setShowAdminBox((prev) => !prev);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-zinc-700 text-zinc-200 hover:bg-white hover:text-[#0B0B0C] hover:border-white transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>{adminToken ? 'Admin panel' : 'Admin prijava'}</span>
              </button>
            </div>
          </div>

          {showAdminBox && !adminToken && (
            <div className="mt-6 pt-6 border-t border-zinc-800">
              <form
                onSubmit={handleFooterAdminLogin}
                className="flex flex-col md:flex-row items-stretch md:items-center gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Admin email"
                  aria-label="Admin email"
                  className="px-4 py-2.5 rounded-lg bg-[#141416] border border-zinc-700 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-white"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Admin lozinka"
                  aria-label="Admin lozinka"
                  className="px-4 py-2.5 rounded-lg bg-[#141416] border border-zinc-700 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <span>{loading ? 'Prijava...' : 'Prijavi se'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="text-xs text-zinc-400 hover:text-white underline px-2 py-1 text-left cursor-pointer whitespace-nowrap"
                >
                  Otvori #/admin stranicu
                </button>
              </form>
              {authError && (
                <p className="mt-2.5 text-xs text-red-400">{authError}</p>
              )}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
