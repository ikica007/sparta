import type { TeamLogoSize } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';

const SIZE_CLASS: Record<TeamLogoSize, string> = {
  mali: 'w-24 h-24',
  srednji: 'w-36 h-36',
  veliki: 'w-52 h-52',
};

/** Logo tima: prikazuje se cijeli (bez isijecanja), u veličini koju bira admin. */
export function TeamLogo({ src, name, size }: { src: string; name: string; size: TeamLogoSize }) {
  if (!src) return null;
  return (
    <SpartaImage
      src={src}
      alt={`Logo — ${name}`}
      className={`${SIZE_CLASS[size]} shrink-0 rounded-2xl object-contain bg-zinc-100`}
    />
  );
}
