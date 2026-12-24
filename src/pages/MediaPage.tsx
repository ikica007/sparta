import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  getEmbedVideoUrl,
  getVideoThumbnail,
  type GalleryAsset,
  type PageId,
  type SiteContent,
} from '../data/spartaData';
import { SpartaImage } from '../components/SpartaImage';
import { MediaRenderer } from '../components/MediaRenderer';
import { FriendsSection } from '../components/FriendsSection';
import { ScrollReveal } from '../components/MotionPrimitives';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

type MediaFilter = 'all' | GalleryAsset['category'] | 'video';

function GalleryThumb({ item }: { item: GalleryAsset }) {
  const isVideo = item.mediaType === 'video';
  const thumb = isVideo ? getVideoThumbnail(item.image) : null;
  const isEmbed = isVideo && Boolean(getEmbedVideoUrl(item.image));

  return (
    <div className="relative w-full h-full">
      {!isVideo && (
        <SpartaImage
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )}
      {isVideo && thumb && (
        <SpartaImage
          src={thumb}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      )}
      {isVideo && !thumb && !isEmbed && (
        <video
          src={`${item.image}#t=0.5`}
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover bg-black"
        />
      )}
      {isVideo && !thumb && isEmbed && <div className="w-full h-full bg-[#141416]" />}
      {isVideo && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-white/90 text-[#0B0B0C] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 ml-0.5" />
          </span>
        </span>
      )}
    </div>
  );
}

interface MediaPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, topic?: string) => void;
}

export function MediaPage({ content, onNavigate }: MediaPageProps) {
  const { media, orgInfo: ORG_INFO } = content;
  const GALLERY_ASSETS = media.gallery;
  const [filter, setFilter] = useState<MediaFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const imageAssets = GALLERY_ASSETS.filter((a) => a.mediaType !== 'video' && a.image);
  const fieldImages = imageAssets.filter((a) => a.category === 'terenske');
  const reelScenes = fieldImages.length > 0 ? fieldImages : imageAssets;
  const [reelIndex, setReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const hasVideos = GALLERY_ASSETS.some((a) => a.mediaType === 'video');

  useEffect(() => {
    if (!isPlaying || reelScenes.length < 2) return;
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % reelScenes.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, reelScenes.length]);

  const filteredAssets =
    filter === 'all'
      ? GALLERY_ASSETS
      : filter === 'video'
        ? GALLERY_ASSETS.filter((item) => item.mediaType === 'video')
        : GALLERY_ASSETS.filter((item) => item.category === filter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredAssets.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredAssets.length) % filteredAssets.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredAssets.length]);

  const currentReel = reelScenes.length > 0 ? reelScenes[reelIndex % reelScenes.length] : null;

  const filterButtons: { id: MediaFilter; label: string }[] = [
    { id: 'all', label: 'Sve' },
    { id: 'terenske', label: 'Terenske akcije' },
    { id: 'timovi', label: 'Timovi' },
    { id: 'arhiva', label: 'Arhiva' },
    ...(hasVideos ? [{ id: 'video' as MediaFilter, label: 'Snimci' }] : []),
  ];
  const lightboxItem = lightboxIndex !== null ? filteredAssets[lightboxIndex] : undefined;

  return (
    <div>
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <ScrollReveal>
            <h1
              className="font-display uppercase tracking-tight text-[#0B0B0C] max-w-4xl leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
            >
              {media.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed whitespace-pre-line">
              {media.lead}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Clean Video / Reel Presentation */}
      {currentReel && (
      <section className="bg-[#0B0B0C] text-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <ScrollReveal className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#141416] border border-zinc-800 flex flex-col">
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentReel.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_CLEAN }}
                    className="absolute inset-0"
                  >
                    <SpartaImage
                      src={currentReel.image}
                      alt={currentReel.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h2 className="font-display text-xl sm:text-2xl uppercase text-white">
                    {currentReel.title}
                  </h2>
                  <p className="text-sm text-zinc-300 mt-1">{currentReel.caption}</p>
                </div>
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-zinc-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pauza' : 'Pusti'}</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Prethodna scena"
                    onClick={() => {
                      setIsPlaying(false);
                      setReelIndex((prev) => (prev - 1 + reelScenes.length) % reelScenes.length);
                    }}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-zinc-700 text-zinc-200 hover:border-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sljedeća scena"
                    onClick={() => {
                      setIsPlaying(false);
                      setReelIndex((prev) => (prev + 1) % reelScenes.length);
                    }}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-zinc-700 text-zinc-200 hover:border-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-1 max-w-[180px]">
                  {reelScenes.map((scene, i) => (
                    <button
                      key={scene.id}
                      type="button"
                      aria-label={scene.title}
                      onClick={() => {
                        setIsPlaying(false);
                        setReelIndex(i);
                      }}
                      className={`h-1 rounded-full flex-1 transition-colors cursor-pointer ${
                        i === reelIndex ? 'bg-white' : 'bg-zinc-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="lg:col-span-4 rounded-2xl bg-[#141416] border border-zinc-800 p-7 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-2xl uppercase text-white">
                  {media.videoTitle}
                </h2>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                  {media.videoText}
                </p>
                {hasVideos && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilter('video');
                      setLightboxIndex(null);
                      document
                        .getElementById('sparta-galerija')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>Pogledaj snimke u galeriji</span>
                  </button>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={ORG_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3 rounded-full bg-white text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={ORG_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3 rounded-full border border-zinc-700 text-white text-xs font-semibold uppercase tracking-wider hover:border-white transition-colors"
                >
                  <span>Facebook Video</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      )}

      {/* Clean Photo Gallery */}
      <section id="sparta-galerija" className="bg-[#F7F7F6] py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#0B0B0C]">
              {media.galleryTitle}
            </h2>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-zinc-200">
              {filterButtons.map((btn) => {
                const active = filter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => {
                      setFilter(btn.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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
          </div>

          {filteredAssets.length === 0 && (
            <p className="text-sm text-zinc-500">U ovoj kategoriji još nema sadržaja.</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredAssets.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full text-left cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full rounded-2xl bg-zinc-200 overflow-hidden">
                    <GalleryThumb item={item} />
                  </div>
                  <h3 className="font-display text-lg uppercase text-[#0B0B0C] mt-4">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 leading-relaxed">{item.caption}</p>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FriendsSection content={content} onNavigate={onNavigate} />

      <AnimatePresence>
        {lightboxIndex !== null && lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Uvećani prikaz"
          >
            <button
              type="button"
              aria-label="Zatvori"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#0B0B0C] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Prethodna"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredAssets.length) % filteredAssets.length
                )
              }
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#0B0B0C] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={lightboxItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: EASE_CLEAN }}
              className="max-w-4xl w-full rounded-2xl bg-[#0B0B0C] overflow-hidden"
            >
              {lightboxItem.mediaType === 'video' ? (
                <div className="aspect-video w-full bg-black">
                  <MediaRenderer
                    src={lightboxItem.image}
                    mediaType="video"
                    alt={lightboxItem.title}
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="max-h-[72vh] flex items-center justify-center bg-black">
                  <SpartaImage
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className="max-h-[72vh] w-auto object-contain"
                  />
                </div>
              )}
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg uppercase text-white">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">{lightboxItem.caption}</p>
                </div>
                <span className="text-xs text-zinc-500 tabular-nums shrink-0">
                  {lightboxIndex + 1} / {filteredAssets.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              aria-label="Sljedeća"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredAssets.length)
              }
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#0B0B0C] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
