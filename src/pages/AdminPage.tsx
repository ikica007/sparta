import { type FormEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Eye,
  Film,
  ImageIcon,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_SITE_CONTENT,
  detectMediaType,
  getEmbedVideoUrl,
  getVideoThumbnail,
  normalizeSiteContent,
  toExternalUrl,
  type ActionStatus,
  type Friend,
  type GalleryAsset,
  type GalleryCategory,
  type HumanitarianAction,
  type MediaType,
  type PageId,
  type SiteContent,
  type TeamLogoSize,
  type TeamUnit,
} from '../data/spartaData';
import { MediaRenderer } from '../components/MediaRenderer';
import { SpartaImage } from '../components/SpartaImage';
import { isVideoFile, uploadMediaFile } from '../lib/mediaUpload';

interface AdminPageProps {
  content: SiteContent;
  token: string | null;
  adminEmail: string | null;
  onLoginSuccess: (token: string, email: string) => void;
  onLogout: () => void;
  onContentSaved: (next: SiteContent) => void;
  onNavigate: (page: PageId) => void;
}

type TabId =
  | 'osnovno'
  | 'pocetna'
  | 'o-nama'
  | 'misija'
  | 'timovi'
  | 'akcije'
  | 'mediji'
  | 'prijatelji'
  | 'kontakt';

const TABS: { id: TabId; label: string }[] = [
  { id: 'osnovno', label: 'Osnovni podaci' },
  { id: 'pocetna', label: 'Početna' },
  { id: 'o-nama', label: 'O organizaciji' },
  { id: 'misija', label: 'Misija' },
  { id: 'timovi', label: 'Timovi' },
  { id: 'akcije', label: 'Humanitarne akcije' },
  { id: 'mediji', label: 'Slike i snimci' },
  { id: 'prijatelji', label: 'Prijatelji' },
  { id: 'kontakt', label: 'Kontakt' },
];

const TEAM_LOGO_SIZES: { id: TeamLogoSize; label: string }[] = [
  { id: 'mali', label: 'Mali' },
  { id: 'srednji', label: 'Srednji' },
  { id: 'veliki', label: 'Veliki' },
];

const ACTION_STATUSES: { id: ActionStatus; label: string }[] = [
  { id: 'aktuelna', label: 'Aktuelna (u toku)' },
  { id: 'zavrsena', label: 'Završena' },
];

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  terenske: 'Terenske akcije',
  timovi: 'Timovi',
  arhiva: 'Arhiva',
};

const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-[#0B0B0C] text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] focus:border-[#0B0B0C]';

const smallButton =
  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-300 bg-white text-xs font-semibold text-[#0B0B0C] hover:border-[#0B0B0C] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function moveItem<T>(list: T[], index: number, delta: number): T[] {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

/** Prihvata adresu, koordinate ili dugi Google Maps link i vraća ono što mapa treba da pokaže. */
function placeFromInput(input: string): string {
  const value = input.trim();
  if (!/^https?:\/\//i.test(value)) return input;
  const pin = value.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (pin) return `${pin[1]}, ${pin[2]}`;
  const fromQuery = mapQueryFromUrl(value);
  if (fromQuery) return fromQuery;
  const center = value.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (center) return `${center[1]}, ${center[2]}`;
  return input;
}

function mapQueryFromUrl(url: string): string {
  try {
    const parsed = new URL(url);
    return (
      parsed.searchParams.get('query') ||
      parsed.searchParams.get('destination') ||
      parsed.searchParams.get('q') ||
      ''
    );
  } catch {
    return '';
  }
}

function mapUrlsFor(place: string) {
  const q = encodeURIComponent(place.trim());
  return {
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${q}`,
    googleDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    googleMapsEmbedUrl: `https://maps.google.com/maps?q=${q}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  };
}

/* ------------------------------------------------------------------ */
/*  Mala UI pomagala                                                   */
/* ------------------------------------------------------------------ */

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-7">
      <h2 className="font-display text-lg uppercase text-[#0B0B0C]">{title}</h2>
      {hint && <p className="mt-1 text-sm text-zinc-500">{hint}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  placeholder,
  type = 'text',
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  const id = useMemo(() => makeId('polje'), []);
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y leading-relaxed`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}

function StringListField({
  label,
  items,
  onChange,
  multiline = false,
  addLabel = 'Dodaj stavku',
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  multiline?: boolean;
  addLabel?: string;
}) {
  return (
    <div>
      <p className="block text-sm font-medium text-[#0B0B0C] mb-1.5">{label}</p>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                aria-label={`${label} ${idx + 1}`}
                rows={3}
                value={item}
                onChange={(e) => onChange(items.map((v, i) => (i === idx ? e.target.value : v)))}
                className={`${inputClass} resize-y leading-relaxed`}
              />
            ) : (
              <input
                aria-label={`${label} ${idx + 1}`}
                value={item}
                onChange={(e) => onChange(items.map((v, i) => (i === idx ? e.target.value : v)))}
                className={inputClass}
              />
            )}
            <button
              type="button"
              aria-label="Ukloni"
              title="Ukloni"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="shrink-0 w-10 h-10 rounded-lg border border-zinc-300 text-zinc-500 hover:text-red-600 hover:border-red-600 flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, ''])} className={`${smallButton} mt-2.5`}>
        <Plus className="w-3.5 h-3.5" />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}

function ChoiceField<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="block text-sm font-medium text-[#0B0B0C] mb-1.5">{label}</p>
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              value === option.id ? 'bg-[#0B0B0C] text-white' : 'text-zinc-600 hover:text-[#0B0B0C]'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function MediaPreview({ src, mediaType, alt }: { src: string; mediaType: MediaType; alt: string }) {
  if (!src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 gap-1.5">
        <ImageIcon className="w-6 h-6" />
        <span className="text-xs">Nema fajla</span>
      </div>
    );
  }
  if (mediaType === 'video') {
    const thumb = getVideoThumbnail(src);
    if (thumb) {
      return <SpartaImage src={thumb} alt={alt} className="w-full h-full object-cover" />;
    }
    return <MediaRenderer src={src} mediaType="video" alt={alt} className="w-full h-full" />;
  }
  return <SpartaImage src={src} alt={alt} className="w-full h-full object-contain bg-zinc-100" />;
}

function MediaField({
  label,
  value,
  onChange,
  token,
  allowVideo = false,
  mediaType,
  onMediaTypeChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  token: string;
  allowVideo?: boolean;
  mediaType?: MediaType;
  onMediaTypeChange?: (type: MediaType) => void;
  hint?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [showLink, setShowLink] = useState(false);
  const effectiveType: MediaType = mediaType ?? 'image';

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setProgress(0);
    try {
      const url = await uploadMediaFile(file, token, setProgress);
      onChange(url);
      onMediaTypeChange?.(isVideoFile(file) ? 'video' : 'image');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload nije uspio.');
    } finally {
      setProgress(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div>
      <p className="block text-sm font-medium text-[#0B0B0C] mb-1.5">{label}</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-48 aspect-[4/3] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 shrink-0">
          <MediaPreview src={value} mediaType={effectiveType} alt={label} />
        </div>
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={progress !== null}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
            >
              {progress !== null ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>
                {progress !== null
                  ? `Otpremanje ${progress}%`
                  : allowVideo
                    ? 'Otpremi sliku ili snimak'
                    : 'Otpremi sliku'}
              </span>
            </button>
            {allowVideo && (
              <button type="button" onClick={() => setShowLink((v) => !v)} className={smallButton}>
                <Link2 className="w-3.5 h-3.5" />
                <span>YouTube / link</span>
              </button>
            )}
            {!allowVideo && (
              <button type="button" onClick={() => setShowLink((v) => !v)} className={smallButton}>
                <Link2 className="w-3.5 h-3.5" />
                <span>Adresa slike</span>
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={allowVideo ? 'image/*,video/mp4,video/webm,video/quicktime' : 'image/*'}
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          {(showLink ||
            (allowVideo && effectiveType === 'video' && !value) ||
            (value && !value.includes('vercel-storage.com') && !value.startsWith('/'))) && (
            <input
              aria-label={`${label} — link`}
              value={value}
              placeholder={allowVideo ? 'https://www.youtube.com/watch?v=...' : 'https://...'}
              onChange={(e) => {
                onChange(e.target.value);
                if (allowVideo) onMediaTypeChange?.(detectMediaType(e.target.value));
              }}
              className={inputClass}
            />
          )}
          {allowVideo && onMediaTypeChange && (
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200">
              {(['image', 'video'] as MediaType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onMediaTypeChange(t)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                    effectiveType === t ? 'bg-[#0B0B0C] text-white' : 'text-zinc-600'
                  }`}
                >
                  {t === 'image' ? <ImageIcon className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
                  <span>{t === 'image' ? 'Slika' : 'Snimak'}</span>
                </button>
              ))}
            </div>
          )}
          {hint && <p className="text-xs text-zinc-500">{hint}</p>}
          {allowVideo && effectiveType === 'video' && value && !getEmbedVideoUrl(value) && (
            <p className="text-xs text-zinc-500">
              Savjet: duže snimke postavite na YouTube i zalijepite link — sajt ostaje brz.
            </p>
          )}
          {error && (
            <p className="flex items-start gap-1.5 text-xs text-red-600">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ItemCard({
  title,
  index,
  total,
  onMove,
  onRemove,
  removeLabel,
  children,
}: {
  title: string;
  index: number;
  total: number;
  onMove: (delta: number) => void;
  onRemove: () => void;
  removeLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-[#F7F7F6] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="font-semibold text-sm text-[#0B0B0C] truncate">
          <span className="text-zinc-400 tabular-nums mr-2">{String(index + 1).padStart(2, '0')}</span>
          {title || 'Bez naslova'}
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            title="Pomjeri gore"
            aria-label="Pomjeri gore"
            disabled={index === 0}
            onClick={() => onMove(-1)}
            className={smallButton}
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title="Pomjeri dole"
            aria-label="Pomjeri dole"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
            className={smallButton}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title={removeLabel}
            aria-label={removeLabel}
            onClick={() => {
              if (window.confirm(`Obrisati "${title || 'ovu stavku'}"? Izmjena važi tek kad kliknete Sačuvaj.`)) {
                onRemove();
              }
            }}
            className={`${smallButton} hover:!border-red-600 hover:text-red-600`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Prijava                                                            */
/* ------------------------------------------------------------------ */

function AdminLogin({
  onLoginSuccess,
  onNavigate,
  notice,
}: {
  onLoginSuccess: (token: string, email: string) => void;
  onNavigate: (page: PageId) => void;
  notice?: string;
}) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/status')
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Server trenutno nije dostupan.');
          setConfigured(true);
          return;
        }
        setConfigured(Boolean(data.configured));
      })
      .catch(() => {
        setError('Greška pri povezivanju sa serverom.');
        setConfigured(true);
      });
  }, []);

  const isSetup = configured === false;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (isSetup && password !== password2) {
      setError('Lozinke se ne poklapaju.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(isSetup ? '/api/admin/setup' : '/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Prijava nije uspjela.');
        if (res.status === 409) setConfigured(true);
        return;
      }
      setPassword('');
      setPassword2('');
      onLoginSuccess(data.token, data.email);
    } catch {
      setError('Greška pri povezivanju sa serverom.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-[#F7F7F6] flex items-center justify-center px-5 py-16">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 p-7 sm:p-9"
      >
        <div className="w-11 h-11 rounded-full bg-[#0B0B0C] text-white flex items-center justify-center">
          <Lock className="w-5 h-5" />
        </div>
        <h1 className="font-display text-2xl uppercase text-[#0B0B0C] mt-5">
          {isSetup ? 'Napravi admin nalog' : 'Admin prijava'}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {isSetup
            ? 'Admin nalog još ne postoji. Unesite email i lozinku kojom će se uređivati sajt.'
            : 'Prijavite se da biste mijenjali tekst, naslove, slike i snimke na sajtu.'}
        </p>
        {notice && (
          <p className="mt-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {notice}
          </p>
        )}

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
              Lozinka
            </label>
            <input
              id="admin-password"
              type="password"
              required
              minLength={isSetup ? 8 : undefined}
              autoComplete={isSetup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
            {isSetup && <p className="mt-1 text-xs text-zinc-500">Najmanje 8 karaktera.</p>}
          </div>
          {isSetup && (
            <div>
              <label htmlFor="admin-password2" className="block text-sm font-medium text-[#0B0B0C] mb-1.5">
                Ponovite lozinku
              </label>
              <input
                id="admin-password2"
                type="password"
                required
                autoComplete="new-password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                className={inputClass}
              />
            </div>
          )}
        </div>

        {error && (
          <p className="mt-4 flex items-start gap-1.5 text-sm text-red-600">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={loading || configured === null}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSetup ? 'Napravi nalog i uđi' : 'Prijavi se'}</span>
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('pocetna')}
          className="mt-3 w-full text-center text-xs text-zinc-500 hover:text-[#0B0B0C] underline cursor-pointer"
        >
          Nazad na sajt
        </button>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Admin panel                                                        */
/* ------------------------------------------------------------------ */

export function AdminPage({
  content,
  token,
  adminEmail,
  onLoginSuccess,
  onLogout,
  onContentSaved,
  onNavigate,
}: AdminPageProps) {
  const [draft, setDraft] = useState<SiteContent>(() => normalizeSiteContent(content));
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    JSON.stringify(normalizeSiteContent(content))
  );
  const [tab, setTab] = useState<TabId>('osnovno');
  const [loadingFresh, setLoadingFresh] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const [sessionNotice, setSessionNotice] = useState('');
  const freshLoadedRef = useRef(false);
  const multiFileRef = useRef<HTMLInputElement>(null);
  const [multiUpload, setMultiUpload] = useState<string | null>(null);

  const dirty = JSON.stringify(draft) !== savedSnapshot;

  // Uvijek uređujemo NAJNOVIJU sačuvanu verziju (da se ne pregaze ranije izmjene).
  useEffect(() => {
    if (!token || freshLoadedRef.current) return;
    freshLoadedRef.current = true;
    setLoadingFresh(true);
    fetch('/api/content?fresh=1', { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        if (res.status === 401) {
          setSessionNotice('Sesija je istekla. Prijavite se ponovo.');
          onLogout();
          return;
        }
        if (res.ok) {
          const fresh = normalizeSiteContent(await res.json());
          setDraft(fresh);
          setSavedSnapshot(JSON.stringify(fresh));
          onContentSaved(fresh);
        } else {
          const current = normalizeSiteContent(content);
          setDraft(current);
          setSavedSnapshot(JSON.stringify(current));
        }
      })
      .catch(() => {
        setStatus({ type: 'error', text: 'Ne mogu da učitam najnoviji sadržaj. Provjerite internet.' });
      })
      .finally(() => setLoadingFresh(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!token) {
    return (
      <AdminLogin
        notice={sessionNotice}
        onNavigate={onNavigate}
        onLoginSuccess={(tok, mail) => {
          freshLoadedRef.current = false;
          setSessionNotice('');
          onLoginSuccess(tok, mail);
        }}
      />
    );
  }

  // Funkcijske izmjene: više izmjena zaredom (npr. link + tip snimka) se ne pregaze.
  const set = <K extends keyof SiteContent>(
    key: K,
    patch: Partial<SiteContent[K]> | ((current: SiteContent[K]) => Partial<SiteContent[K]>)
  ) => {
    setStatus(null);
    setDraft((prev) => {
      const current = prev[key];
      const resolved = typeof patch === 'function' ? patch(current) : patch;
      return { ...prev, [key]: { ...(current as object), ...resolved } };
    });
  };

  const { orgInfo, home, about, mission, teams, actions, media, friends, contact } = draft;

  const updateTeam = (idx: number, patch: Partial<TeamUnit>) =>
    set('teams', (cur) => ({
      items: cur.items.map((t, i) => (i === idx ? { ...t, ...patch } : t)),
    }));

  const updateAction = (id: string, patch: Partial<HumanitarianAction>) =>
    set('actions', (cur) => ({
      items: cur.items.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));

  const updateFriend = (id: string, patch: Partial<Friend>) =>
    set('friends', (cur) => ({
      items: cur.items.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));

  const updateGallery = (idx: number, patch: Partial<GalleryAsset>) =>
    set('media', (cur) => ({
      gallery: cur.gallery.map((g, i) => (i === idx ? { ...g, ...patch } : g)),
    }));

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content: draft }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSessionNotice('Sesija je istekla. Prijavite se ponovo — nesačuvane izmjene su izgubljene.');
        onLogout();
        return;
      }
      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Čuvanje nije uspjelo.' });
        return;
      }
      const saved = normalizeSiteContent(data.content ?? draft);
      setDraft(saved);
      setSavedSnapshot(JSON.stringify(saved));
      onContentSaved(saved);
      setStatus({
        type: 'ok',
        text: data.live
          ? 'Sačuvano. Izmjene su odmah vidljive na sajtu.'
          : 'Sačuvano. Posjetioci vide izmjene u roku od 5 minuta.',
      });
    } catch {
      setStatus({ type: 'error', text: 'Greška pri povezivanju sa serverom. Pokušajte ponovo.' });
    } finally {
      setSaving(false);
    }
  };

  const handleMultiUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files);
    const added: GalleryAsset[] = [];
    const errors: string[] = [];
    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      setMultiUpload(`Otpremanje ${i + 1}/${list.length}: ${file.name}`);
      try {
        const url = await uploadMediaFile(file, token, (p) =>
          setMultiUpload(`Otpremanje ${i + 1}/${list.length}: ${file.name} (${p}%)`)
        );
        added.push({
          id: makeId('media'),
          title: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
          caption: '',
          category: 'terenske',
          location: '',
          image: url,
          mediaType: isVideoFile(file) ? 'video' : 'image',
          aspect: 'wide',
        });
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'greška'}`);
      }
    }
    setMultiUpload(null);
    if (multiFileRef.current) multiFileRef.current.value = '';
    if (added.length > 0) {
      setDraft((prev) => ({ ...prev, media: { ...prev.media, gallery: [...added, ...prev.media.gallery] } }));
    }
    setStatus(
      errors.length > 0
        ? { type: 'error', text: errors.join(' · ') }
        : {
            type: 'ok',
            text: `Dodato: ${added.length}. Upišite naslove pa kliknite Sačuvaj izmjene.`,
          }
    );
  };

  return (
    <div className="bg-[#F7F7F6] min-h-screen pb-32">
      {/* Zaglavlje */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl uppercase text-[#0B0B0C]">Admin panel</h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              Prijavljeni ste kao <span className="font-medium text-[#0B0B0C]">{adminEmail}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                if (!dirty || window.confirm('Imate nesačuvane izmjene. Ipak izaći iz admina?')) {
                  onNavigate('pocetna');
                }
              }}
              className={smallButton}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Pogledaj sajt</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (!dirty || window.confirm('Imate nesačuvane izmjene. Ipak se odjaviti?')) {
                  onLogout();
                  onNavigate('pocetna');
                }
              }}
              className={smallButton}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Odjavi se</span>
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <nav aria-label="Dijelovi sajta" className="flex gap-1 overflow-x-auto -mb-px">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'border-[#0B0B0C] text-[#0B0B0C]'
                    : 'border-transparent text-zinc-500 hover:text-[#0B0B0C]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 space-y-6">
        {loadingFresh && (
          <p className="flex items-center gap-2 text-sm text-zinc-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Učitavam najnoviji sadržaj…</span>
          </p>
        )}

        {/* OSNOVNI PODACI */}
        {tab === 'osnovno' && (
          <>
            <Section title="Logo i naziv" hint="Prikazuje se u meniju, na početnoj i u dnu sajta.">
              <MediaField
                label="Logo"
                value={orgInfo.logoUrl}
                onChange={(url) => set('orgInfo', { logoUrl: url })}
                token={token}
                hint="Najbolje PNG ili JPG na bijeloj pozadini."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField
                  label="Kratki naziv (meni)"
                  value={orgInfo.shortName}
                  onChange={(v) => set('orgInfo', { shortName: v })}
                />
                <TextField
                  label="Pun naziv (dno sajta)"
                  value={orgInfo.fullName}
                  onChange={(v) => set('orgInfo', { fullName: v })}
                />
              </div>
              <TextField
                label="Slogan (dno sajta)"
                value={orgInfo.slogan}
                onChange={(v) => set('orgInfo', { slogan: v })}
              />
            </Section>

            <Section title="Kontakt podaci" hint="Koriste se na svim stranicama.">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField
                  label="Telefon"
                  value={orgInfo.phoneDisplay}
                  onChange={(v) =>
                    set('orgInfo', { phoneDisplay: v, phoneHref: `tel:${v.replace(/[^\d+]/g, '')}` })
                  }
                  hint="Klik na broj na sajtu otvara WhatsApp."
                />
                <TextField
                  label="Email"
                  type="email"
                  value={orgInfo.email}
                  onChange={(v) => set('orgInfo', { email: v })}
                />
                <TextField
                  label="Grad / sjedište"
                  value={orgInfo.city}
                  onChange={(v) => set('orgInfo', { city: v })}
                />
                <TextField
                  label="Radno vrijeme"
                  value={orgInfo.hours}
                  onChange={(v) => set('orgInfo', { hours: v })}
                />
                <TextField
                  label="Instagram link"
                  value={orgInfo.instagramUrl}
                  onChange={(v) => set('orgInfo', { instagramUrl: v })}
                  placeholder="https://www.instagram.com/..."
                />
                <TextField
                  label="Facebook link"
                  value={orgInfo.facebookUrl}
                  onChange={(v) => set('orgInfo', { facebookUrl: v })}
                  placeholder="https://www.facebook.com/..."
                />
              </div>
              <TextField
                label="Lokacija na mapi"
                value={mapQueryFromUrl(orgInfo.googleMapsUrl)}
                onChange={(v) => set('orgInfo', mapUrlsFor(placeFromInput(v)))}
                hint="Upišite adresu ili koordinate (npr. 43.0358, 19.7475), ili zalijepite dugi link iz Google Maps. Kratki maps.app.goo.gl link prvo otvorite, pa kopirajte adresu iz pretraživača."
              />
            </Section>
          </>
        )}

        {/* POČETNA */}
        {tab === 'pocetna' && (
          <>
            <Section
              title="Pozadina početne"
              hint="Velika fotografija iza logoa i naslova. Logo se mijenja u kartici „Osnovni podaci“."
            >
              <MediaField
                label="Slika u pozadini"
                value={home.heroBackground}
                onChange={(url) => set('home', { heroBackground: url })}
                token={token}
                hint="Najbolje položena fotografija, širine bar 1920 px."
              />
              {home.heroBackground && (
                <button
                  type="button"
                  onClick={() => set('home', { heroBackground: '' })}
                  className={smallButton}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Ukloni pozadinu</span>
                </button>
              )}
            </Section>

            <Section title="Glavni naslov">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField
                  label="Naslov — prvi red"
                  value={home.heroTitleTop}
                  onChange={(v) => set('home', { heroTitleTop: v })}
                />
                <TextField
                  label="Naslov — drugi red"
                  value={home.heroTitleBottom}
                  onChange={(v) => set('home', { heroTitleBottom: v })}
                />
              </div>
              <TextField
                label="Tekst ispod naslova"
                multiline
                value={home.heroLead}
                onChange={(v) => set('home', { heroLead: v })}
              />
            </Section>

            <Section title="Sekcija „Naša misija“">
              <TextField
                label="Naslov"
                value={home.missionTitle}
                onChange={(v) => set('home', { missionTitle: v })}
              />
              <TextField
                label="Tekst"
                multiline
                rows={4}
                value={home.missionText}
                onChange={(v) => set('home', { missionText: v })}
              />
              <MediaField
                label="Slika"
                value={home.missionImage}
                onChange={(url) => set('home', { missionImage: url })}
                token={token}
              />
              <label className="flex items-center gap-2.5 text-sm text-[#0B0B0C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={home.goalsVisible}
                  onChange={(e) => set('home', { goalsVisible: e.target.checked })}
                  className="w-4 h-4 accent-[#0B0B0C]"
                />
                <span>Prikaži listu ciljeva ispod (uređuje se u kartici „Misija“)</span>
              </label>
            </Section>

            <Section title="Sekcija „Timovi“" hint="Same timove uređujete u kartici „Timovi“.">
              <TextField
                label="Naslov"
                value={home.teamsTitle}
                onChange={(v) => set('home', { teamsTitle: v })}
              />
              <TextField
                label="Podnaslov"
                value={home.teamsLead}
                onChange={(v) => set('home', { teamsLead: v })}
              />
            </Section>

            <Section title="Sekcija „Slike i snimci“" hint="Tri slike koje se vide na početnoj.">
              <TextField
                label="Naslov"
                value={home.mediaTitle}
                onChange={(v) => set('home', { mediaTitle: v })}
              />
              <TextField
                label="Podnaslov"
                value={home.mediaLead}
                onChange={(v) => set('home', { mediaLead: v })}
              />
              {[0, 1, 2].map((i) => (
                <MediaField
                  key={i}
                  label={`Slika ${i + 1}`}
                  value={home.mediaPreview[i] || ''}
                  onChange={(url) =>
                    set('home', (cur) => {
                      const next = [...cur.mediaPreview];
                      while (next.length < 3) next.push('');
                      next[i] = url;
                      return { mediaPreview: next };
                    })
                  }
                  token={token}
                />
              ))}
            </Section>

            <Section title="Sekcija „Kontakt“">
              <TextField
                label="Naslov"
                value={home.contactTitle}
                onChange={(v) => set('home', { contactTitle: v })}
              />
              <TextField
                label="Tekst"
                multiline
                value={home.contactLead}
                onChange={(v) => set('home', { contactLead: v })}
              />
            </Section>
          </>
        )}

        {/* O ORGANIZACIJI */}
        {tab === 'o-nama' && (
          <>
            <Section title="Naslov i uvod">
              <TextField
                label="Naslov stranice"
                multiline
                rows={2}
                value={about.title}
                onChange={(v) => set('about', { title: v })}
              />
              <TextField
                label="Uvodni tekst"
                multiline
                rows={4}
                value={about.intro}
                onChange={(v) => set('about', { intro: v })}
              />
            </Section>
            <Section title="Tekst">
              <StringListField
                label="Pasusi"
                multiline
                items={about.paragraphs}
                onChange={(items) => set('about', { paragraphs: items })}
                addLabel="Dodaj pasus"
              />
            </Section>
            <Section title="Vrijednosti">
              {about.values.map((val, idx) => (
                <ItemCard
                  key={idx}
                  title={val.title}
                  index={idx}
                  total={about.values.length}
                  removeLabel="Obriši vrijednost"
                  onMove={(d) => set('about', { values: moveItem(about.values, idx, d) })}
                  onRemove={() => set('about', { values: about.values.filter((_, i) => i !== idx) })}
                >
                  <TextField
                    label="Naslov"
                    value={val.title}
                    onChange={(v) =>
                      set('about', {
                        values: about.values.map((x, i) => (i === idx ? { ...x, title: v } : x)),
                      })
                    }
                  />
                  <TextField
                    label="Opis"
                    multiline
                    value={val.description}
                    onChange={(v) =>
                      set('about', {
                        values: about.values.map((x, i) => (i === idx ? { ...x, description: v } : x)),
                      })
                    }
                  />
                </ItemCard>
              ))}
              <button
                type="button"
                onClick={() => set('about', { values: [...about.values, { title: '', description: '' }] })}
                className={smallButton}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Dodaj vrijednost</span>
              </button>
            </Section>
            <Section title="Slika">
              <MediaField
                label="Slika na stranici"
                value={about.image}
                onChange={(url) => set('about', { image: url })}
                token={token}
              />
            </Section>
          </>
        )}

        {/* MISIJA */}
        {tab === 'misija' && (
          <>
            <Section title="Naslov i uvod">
              <TextField label="Naslov" value={mission.title} onChange={(v) => set('mission', { title: v })} />
              <TextField
                label="Uvodni tekst"
                multiline
                value={mission.lead}
                onChange={(v) => set('mission', { lead: v })}
              />
            </Section>
            <Section title="Ciljevi" hint="Prikazuju se na stranici Misija i na početnoj.">
              {mission.goals.map((goal, idx) => (
                <ItemCard
                  key={idx}
                  title={goal.title}
                  index={idx}
                  total={mission.goals.length}
                  removeLabel="Obriši cilj"
                  onMove={(d) => set('mission', { goals: moveItem(mission.goals, idx, d) })}
                  onRemove={() => set('mission', { goals: mission.goals.filter((_, i) => i !== idx) })}
                >
                  <TextField
                    label="Naslov cilja"
                    value={goal.title}
                    onChange={(v) =>
                      set('mission', {
                        goals: mission.goals.map((g, i) => (i === idx ? { ...g, title: v } : g)),
                      })
                    }
                  />
                  <TextField
                    label="Opis"
                    multiline
                    value={goal.description}
                    onChange={(v) =>
                      set('mission', {
                        goals: mission.goals.map((g, i) => (i === idx ? { ...g, description: v } : g)),
                      })
                    }
                  />
                </ItemCard>
              ))}
              <button
                type="button"
                onClick={() =>
                  set('mission', {
                    goals: [
                      ...mission.goals,
                      { number: '', title: '', description: '', scope: '' },
                    ],
                  })
                }
                className={smallButton}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Dodaj cilj</span>
              </button>
            </Section>
            <Section title="Donja sekcija">
              <TextField
                label="Naslov"
                value={mission.sectionTitle}
                onChange={(v) => set('mission', { sectionTitle: v })}
              />
              <TextField
                label="Tekst"
                multiline
                value={mission.sectionText}
                onChange={(v) => set('mission', { sectionText: v })}
              />
              {[0, 1, 2].map((i) => (
                <MediaField
                  key={i}
                  label={`Slika ${i + 1}`}
                  value={mission.images[i] || ''}
                  onChange={(url) =>
                    set('mission', (cur) => {
                      const next = [...cur.images];
                      while (next.length < 3) next.push('');
                      next[i] = url;
                      return { images: next };
                    })
                  }
                  token={token}
                />
              ))}
            </Section>
          </>
        )}

        {/* TIMOVI */}
        {tab === 'timovi' && (
          <>
            <Section title="Naslov i uvod">
              <TextField label="Naslov" value={teams.title} onChange={(v) => set('teams', { title: v })} />
              <TextField
                label="Uvodni tekst"
                multiline
                value={teams.lead}
                onChange={(v) => set('teams', { lead: v })}
              />
            </Section>
            <Section title="Veličina logoa" hint="Važi za sve timove, na početnoj i na stranici Timovi.">
              <ChoiceField
                label="Veličina"
                options={TEAM_LOGO_SIZES}
                value={teams.logoSize}
                onChange={(logoSize) => set('teams', { logoSize })}
              />
            </Section>
            <Section title="Timovi">
              {teams.items.map((team, idx) => (
                <ItemCard
                  key={team.id}
                  title={team.name}
                  index={idx}
                  total={teams.items.length}
                  removeLabel="Obriši tim"
                  onMove={(d) => set('teams', { items: moveItem(teams.items, idx, d) })}
                  onRemove={() => set('teams', { items: teams.items.filter((_, i) => i !== idx) })}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField label="Naziv tima" value={team.name} onChange={(v) => updateTeam(idx, { name: v })} />
                    <TextField
                      label="Kategorija"
                      value={team.category}
                      onChange={(v) => updateTeam(idx, { category: v })}
                    />
                  </div>
                  <TextField
                    label="Kratak opis (početna)"
                    multiline
                    rows={2}
                    value={team.summary}
                    onChange={(v) => updateTeam(idx, { summary: v })}
                  />
                  <TextField
                    label="Opis (stranica Timovi)"
                    multiline
                    rows={4}
                    value={team.description}
                    onChange={(v) => updateTeam(idx, { description: v })}
                  />
                  <MediaField
                    label="Logo tima"
                    value={team.image}
                    onChange={(url) => updateTeam(idx, { image: url })}
                    token={token}
                    hint="Najbolje kvadratna slika. Prikazuje se cijela, bez isijecanja."
                  />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <StringListField
                      label="Zadaci"
                      items={team.capabilities}
                      onChange={(items) => updateTeam(idx, { capabilities: items })}
                      addLabel="Dodaj zadatak"
                    />
                    <StringListField
                      label="Oprema"
                      items={team.equipment}
                      onChange={(items) => updateTeam(idx, { equipment: items })}
                      addLabel="Dodaj opremu"
                    />
                  </div>
                </ItemCard>
              ))}
              <button
                type="button"
                onClick={() =>
                  set('teams', {
                    items: [
                      ...teams.items,
                      {
                        id: makeId('tim'),
                        code: '',
                        name: 'Novi tim',
                        category: '',
                        summary: '',
                        description: '',
                        image: '',
                        capabilities: [],
                        equipment: [],
                      },
                    ],
                  })
                }
                className={smallButton}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Dodaj tim</span>
              </button>
            </Section>
          </>
        )}

        {/* HUMANITARNE AKCIJE */}
        {tab === 'akcije' && (
          <>
            <Section title="Naslov i uvod">
              <TextField
                label="Naslov stranice"
                value={actions.title}
                onChange={(v) => set('actions', { title: v })}
              />
              <TextField
                label="Uvodni tekst"
                multiline
                value={actions.lead}
                onChange={(v) => set('actions', { lead: v })}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField
                  label="Naslov za akcije u toku"
                  value={actions.currentTitle}
                  onChange={(v) => set('actions', { currentTitle: v })}
                />
                <TextField
                  label="Naslov za završene akcije"
                  value={actions.pastTitle}
                  onChange={(v) => set('actions', { pastTitle: v })}
                />
              </div>
            </Section>

            <Section
              title={`Akcije (${actions.items.length})`}
              hint="Kad se akcija završi, samo prebacite status na „Završena“ i ona prelazi u donji dio stranice."
            >
              <div className="flex flex-wrap gap-2">
                {ACTION_STATUSES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      set('actions', (cur) => ({
                        items: [
                          {
                            id: makeId('akcija'),
                            title: '',
                            description: '',
                            status: s.id,
                            date: '',
                            location: '',
                            images: [],
                          },
                          ...cur.items,
                        ],
                      }))
                    }
                    className={smallButton}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{s.id === 'aktuelna' ? 'Dodaj aktuelnu akciju' : 'Dodaj završenu akciju'}</span>
                  </button>
                ))}
              </div>

              {actions.items.map((action, idx) => (
                <ItemCard
                  key={action.id}
                  title={action.title}
                  index={idx}
                  total={actions.items.length}
                  removeLabel="Obriši akciju"
                  onMove={(d) => set('actions', (cur) => ({ items: moveItem(cur.items, idx, d) }))}
                  onRemove={() =>
                    set('actions', (cur) => ({ items: cur.items.filter((a) => a.id !== action.id) }))
                  }
                >
                  <ChoiceField
                    label="Status"
                    options={ACTION_STATUSES}
                    value={action.status}
                    onChange={(status) => updateAction(action.id, { status })}
                  />
                  <TextField
                    label="Naslov akcije"
                    value={action.title}
                    onChange={(v) => updateAction(action.id, { title: v })}
                  />
                  <TextField
                    label="Opis akcije"
                    multiline
                    rows={6}
                    value={action.description}
                    onChange={(v) => updateAction(action.id, { description: v })}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      label="Datum"
                      placeholder="npr. 24. decembar 2026."
                      value={action.date}
                      onChange={(v) => updateAction(action.id, { date: v })}
                    />
                    <TextField
                      label="Mjesto"
                      placeholder="npr. Bijelo Polje"
                      value={action.location}
                      onChange={(v) => updateAction(action.id, { location: v })}
                    />
                  </div>
                  {[...action.images, ''].map((src, i) => (
                    <div key={i} className="space-y-2">
                      <MediaField
                        label={i === 0 ? 'Naslovna slika' : `Slika ${i + 1}`}
                        value={src}
                        onChange={(url) =>
                          set('actions', (cur) => ({
                            items: cur.items.map((a) => {
                              if (a.id !== action.id) return a;
                              const images = [...a.images];
                              images[i] = url;
                              return { ...a, images: images.filter(Boolean) };
                            }),
                          }))
                        }
                        token={token}
                      />
                      {src && (
                        <button
                          type="button"
                          onClick={() =>
                            updateAction(action.id, {
                              images: action.images.filter((_, n) => n !== i),
                            })
                          }
                          className={smallButton}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Ukloni sliku</span>
                        </button>
                      )}
                    </div>
                  ))}
                </ItemCard>
              ))}
            </Section>
          </>
        )}

        {/* PRIJATELJI ORGANIZACIJE */}
        {tab === 'prijatelji' && (
          <>
            <Section
              title="Sekcija „Prijatelji organizacije“"
              hint="Ima svoju stranicu u meniju, a vidi se i ispod slika i snimaka na početnoj i na stranici Slike i snimci."
            >
              <TextField
                label="Naslov"
                value={friends.title}
                onChange={(v) => set('friends', { title: v })}
              />
              <TextField
                label="Tekst"
                multiline
                rows={2}
                value={friends.lead}
                onChange={(v) => set('friends', { lead: v })}
              />
              <label className="flex items-center gap-2.5 text-sm text-[#0B0B0C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={friends.visible}
                  onChange={(e) => set('friends', { visible: e.target.checked })}
                  className="w-4 h-4 accent-[#0B0B0C]"
                />
                <span>Prikaži sekciju na sajtu</span>
              </label>
            </Section>

            <Section title={`Prijatelji (${friends.items.length})`}>
              {friends.items.map((friend, idx) => (
                <ItemCard
                  key={friend.id}
                  title={friend.name}
                  index={idx}
                  total={friends.items.length}
                  removeLabel="Obriši prijatelja"
                  onMove={(d) => set('friends', (cur) => ({ items: moveItem(cur.items, idx, d) }))}
                  onRemove={() =>
                    set('friends', (cur) => ({ items: cur.items.filter((f) => f.id !== friend.id) }))
                  }
                >
                  <TextField
                    label="Ime firme"
                    value={friend.name}
                    onChange={(v) => updateFriend(friend.id, { name: v })}
                  />
                  <MediaField
                    label="Logo firme"
                    value={friend.logo}
                    onChange={(url) => updateFriend(friend.id, { logo: url })}
                    token={token}
                    hint="Najbolje PNG sa providnom ili bijelom pozadinom."
                  />
                  <TextField
                    label="Sajt ili Instagram (nije obavezno)"
                    placeholder="https://www.firma.me"
                    value={friend.url}
                    onChange={(v) => updateFriend(friend.id, { url: v })}
                    hint={
                      friend.url.trim() && !toExternalUrl(friend.url)
                        ? 'Ovo nije ispravna adresa, pa logo neće biti link.'
                        : undefined
                    }
                  />
                </ItemCard>
              ))}
              <button
                type="button"
                onClick={() =>
                  set('friends', (cur) => ({
                    items: [...cur.items, { id: makeId('prijatelj'), name: '', logo: '', url: '' }],
                  }))
                }
                className={smallButton}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Dodaj prijatelja</span>
              </button>
            </Section>
          </>
        )}

        {/* SLIKE I SNIMCI */}
        {tab === 'mediji' && (
          <>
            <Section title="Tekstovi stranice">
              <TextField label="Naslov stranice" value={media.title} onChange={(v) => set('media', { title: v })} />
              <TextField
                label="Uvodni tekst"
                multiline
                value={media.lead}
                onChange={(v) => set('media', { lead: v })}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField
                  label="Naslov okvira za video"
                  value={media.videoTitle}
                  onChange={(v) => set('media', { videoTitle: v })}
                />
                <TextField
                  label="Naslov galerije"
                  value={media.galleryTitle}
                  onChange={(v) => set('media', { galleryTitle: v })}
                />
              </div>
              <TextField
                label="Tekst okvira za video"
                multiline
                rows={2}
                value={media.videoText}
                onChange={(v) => set('media', { videoText: v })}
              />
            </Section>

            <Section
              title={`Galerija (${media.gallery.length})`}
              hint="Dodajte više slika ili snimaka odjednom, ili YouTube link. Prva stavka se prikazuje prva."
            >
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={multiUpload !== null}
                  onClick={() => multiFileRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {multiUpload ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>Dodaj slike / snimke</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    set('media', {
                      gallery: [
                        {
                          id: makeId('media'),
                          title: '',
                          caption: '',
                          category: 'terenske',
                          location: '',
                          image: '',
                          mediaType: 'video',
                          aspect: 'wide',
                        },
                        ...media.gallery,
                      ],
                    })
                  }
                  className={smallButton}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Dodaj YouTube link</span>
                </button>
                <input
                  ref={multiFileRef}
                  type="file"
                  multiple
                  accept="image/*,video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) => handleMultiUpload(e.target.files)}
                />
              </div>
              {multiUpload && <p className="text-sm text-zinc-600">{multiUpload}</p>}

              {media.gallery.map((item, idx) => (
                <ItemCard
                  key={item.id}
                  title={item.title}
                  index={idx}
                  total={media.gallery.length}
                  removeLabel="Obriši iz galerije"
                  onMove={(d) => set('media', { gallery: moveItem(media.gallery, idx, d) })}
                  onRemove={() => set('media', { gallery: media.gallery.filter((_, i) => i !== idx) })}
                >
                  <MediaField
                    label="Slika ili snimak"
                    value={item.image}
                    onChange={(url) => updateGallery(idx, { image: url })}
                    mediaType={item.mediaType ?? 'image'}
                    onMediaTypeChange={(type) => updateGallery(idx, { mediaType: type })}
                    allowVideo
                    token={token}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField label="Naslov" value={item.title} onChange={(v) => updateGallery(idx, { title: v })} />
                    <TextField
                      label="Lokacija"
                      value={item.location}
                      onChange={(v) => updateGallery(idx, { location: v })}
                    />
                  </div>
                  <TextField
                    label="Opis"
                    multiline
                    rows={2}
                    value={item.caption}
                    onChange={(v) => updateGallery(idx, { caption: v })}
                  />
                  <div>
                    <label className="block text-sm font-medium text-[#0B0B0C] mb-1.5" htmlFor={`kat-${item.id}`}>
                      Kategorija
                    </label>
                    <select
                      id={`kat-${item.id}`}
                      value={item.category}
                      onChange={(e) => updateGallery(idx, { category: e.target.value as GalleryCategory })}
                      className={`${inputClass} sm:max-w-xs`}
                    >
                      {(Object.keys(CATEGORY_LABELS) as GalleryCategory[]).map((c) => (
                        <option key={c} value={c}>
                          {CATEGORY_LABELS[c]}
                        </option>
                      ))}
                    </select>
                  </div>
                </ItemCard>
              ))}
            </Section>
          </>
        )}

        {/* KONTAKT */}
        {tab === 'kontakt' && (
          <Section title="Stranica Kontakt" hint="Telefon, email i lokaciju mijenjate u „Osnovni podaci“.">
            <TextField label="Naslov" value={contact.title} onChange={(v) => set('contact', { title: v })} />
            <TextField
              label="Uvodni tekst"
              multiline
              value={contact.lead}
              onChange={(v) => set('contact', { lead: v })}
            />
          </Section>
        )}

        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Vratiti SAV sadržaj na prvobitnu verziju sajta? Izmjena važi tek kad kliknete Sačuvaj.'
                )
              ) {
                setDraft(normalizeSiteContent(DEFAULT_SITE_CONTENT));
              }
            }}
            className="text-xs text-zinc-500 hover:text-red-600 underline cursor-pointer"
          >
            Vrati sav sadržaj na prvobitnu verziju
          </button>
        </div>
      </div>

      {/* Traka za čuvanje */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-zinc-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm min-h-5" aria-live="polite">
            {status ? (
              <span
                className={`flex items-start gap-1.5 ${status.type === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}
              >
                {status.type === 'ok' ? (
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </span>
            ) : dirty ? (
              <span className="text-amber-700">Imate nesačuvane izmjene.</span>
            ) : (
              <span className="text-zinc-500">Sve izmjene su sačuvane.</span>
            )}
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              disabled={!dirty || saving}
              onClick={() => {
                setDraft(JSON.parse(savedSnapshot));
                setStatus(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-zinc-300 text-xs font-semibold text-[#0B0B0C] hover:border-[#0B0B0C] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <X className="w-3.5 h-3.5" />
              <span>Odbaci izmjene</span>
            </button>
            <button
              type="button"
              disabled={!dirty || saving || multiUpload !== null}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Čuvanje…' : 'Sačuvaj izmjene'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
