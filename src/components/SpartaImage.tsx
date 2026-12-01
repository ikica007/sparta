import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SpartaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SpartaImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SpartaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#141416] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shield className="w-8 h-8 text-zinc-400 mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm tracking-wide uppercase text-zinc-200">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
