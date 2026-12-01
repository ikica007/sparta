import { getEmbedVideoUrl, isSafeMediaUrl } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';

interface MediaRendererProps {
  src: string;
  mediaType?: 'image' | 'video';
  alt: string;
  className?: string;
  controls?: boolean;
}

export function MediaRenderer({
  src,
  mediaType = 'image',
  alt,
  className = '',
  controls = true,
}: MediaRendererProps) {
  if (!isSafeMediaUrl(src)) {
    return (
      <SpartaImage src="/media/field-water-rescue.jpg" alt={alt} className={className} />
    );
  }

  if (mediaType === 'video') {
    const embedUrl = getEmbedVideoUrl(src);
    if (embedUrl) {
      return (
        <iframe
          src={embedUrl}
          title={alt}
          className={`w-full h-full border-0 ${className}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      );
    }

    return (
      <video
        src={src}
        controls={controls}
        playsInline
        preload="metadata"
        className={`w-full h-full object-cover bg-black ${className}`}
      >
        Vaš pretraživač ne podržava prikaz video zapisa.
      </video>
    );
  }

  return <SpartaImage src={src} alt={alt} className={className} />;
}
