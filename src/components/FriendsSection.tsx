import { ArrowRight, ExternalLink, Plus } from 'lucide-react';
import { toExternalUrl, type Friend, type PageId, type SiteContent } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';
import { ScrollReveal } from './MotionPrimitives';

interface FriendsSectionProps {
  content: SiteContent;
  onNavigate: (page: PageId, topic?: string) => void;
  /** Kad je sekcija samostalna stranica, naslov je glavni naslov (h1). */
  asPage?: boolean;
}

const EMPTY_SLOTS = 4;

function FriendCard({ friend }: { friend: Friend }) {
  const href = toExternalUrl(friend.url);
  const body = (
    <>
      <div className="h-24 w-full flex items-center justify-center">
        {friend.logo ? (
          <SpartaImage
            src={friend.logo}
            alt={friend.name ? `Logo — ${friend.name}` : 'Logo prijatelja organizacije'}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="font-display text-3xl uppercase text-zinc-300" aria-hidden="true">
            {friend.name.trim().charAt(0)}
          </span>
        )}
      </div>
      {friend.name && (
        <p className="mt-5 text-sm font-semibold text-[#0B0B0C] text-center break-words">
          {friend.name}
          {href && <ExternalLink className="inline-block w-3.5 h-3.5 ml-1.5 -mt-0.5 text-zinc-400" />}
        </p>
      )}
    </>
  );
  const className =
    'h-full rounded-2xl border border-zinc-200 bg-white p-6 flex flex-col items-center justify-center';

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:border-[#0B0B0C] transition-colors`}
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

export function FriendsSection({ content, onNavigate, asPage = false }: FriendsSectionProps) {
  const { friends } = content;
  if (!friends.visible) return null;
  const items = friends.items.filter((f) => f.logo || f.name.trim());
  const Heading = asPage ? 'h1' : 'h2';
  const openContact = () => onNavigate('kontakt', 'Prijatelj organizacije');

  return (
    <section
      id="prijatelji-organizacije"
      className="bg-white py-20 sm:py-24 border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Heading className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C]">
              {friends.title}
            </Heading>
            {friends.lead && (
              <p className="mt-2 text-base text-zinc-600 max-w-2xl whitespace-pre-line">
                {friends.lead}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={openContact}
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider hover:border-[#0B0B0C] transition-colors cursor-pointer"
          >
            <span>Postani prijatelj</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </ScrollReveal>

        {items.length > 0 ? (
          <ul className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {items.map((friend, idx) => (
              <li key={friend.id}>
                <ScrollReveal delay={Math.min(idx, 8) * 0.04} className="h-full">
                  <FriendCard friend={friend} />
                </ScrollReveal>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: EMPTY_SLOTS }, (_, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={openContact}
                  className="w-full h-44 rounded-2xl border-2 border-dashed border-zinc-300 bg-[#F7F7F6] p-4 flex flex-col items-center justify-center gap-3 text-sm font-semibold text-zinc-500 hover:border-[#0B0B0C] hover:text-[#0B0B0C] transition-colors cursor-pointer"
                >
                  <Plus className="w-5 h-5" />
                  <span>Mjesto za vaš logo</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
