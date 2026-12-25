import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, whatsAppUrl, type OrgInfo, type PageId } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface NavbarProps {
  orgInfo: OrgInfo;
  /** Stranice koje je admin sakrio. */
  hiddenPages: PageId[];
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export function Navbar({ orgInfo, hiddenPages, activePage, onNavigate, menuOpen, setMenuOpen }: NavbarProps) {
  const ORG_INFO = orgInfo;
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, setMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const menuItems = NAV_ITEMS.filter((item) => !hiddenPages.includes(item.id));
  const topNavItems = menuItems.filter((item) => item.id !== 'kontakt');

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Clean Brand Mark */}
          <button
            type="button"
            onClick={() => handleSelectPage('pocetna')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0C]"
          >
            <SpartaImage
              src={ORG_INFO.logoUrl}
              alt="SPARTA Crna Gora logo"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="font-display text-base sm:text-lg tracking-tight text-[#0B0B0C] uppercase">
              {ORG_INFO.shortName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Glavna navigacija"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {topNavItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`${item.id === 'prijatelji' ? 'hidden xl:block ' : ''}relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0B0B0C] font-semibold'
                      : 'text-zinc-500 hover:text-[#0B0B0C]'
                  }`}
                >
                  {item.shortLabel}
                  {isActive && (
                    <motion.span
                      layoutId="sparta-nav-underline"
                      transition={{ duration: 0.28, ease: EASE_CLEAN }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0B0B0C]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Contact Action + Clean Hamburger Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectPage('kontakt')}
              className={`hidden sm:inline-flex items-center px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-full ${
                activePage === 'kontakt'
                  ? 'bg-[#0B0B0C] text-white'
                  : 'bg-[#0B0B0C] text-white hover:bg-zinc-800'
              }`}
            >
              Kontakt
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="sparta-hamburger-drawer"
              aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0B0B0C] hover:bg-zinc-100 transition-colors shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Minimalist Hamburger Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Navigacioni meni stranica"
          >
            <motion.button
              type="button"
              aria-label="Zatvori navigaciju"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs cursor-pointer"
            />

            <motion.aside
              id="sparta-hamburger-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: EASE_CLEAN }}
              className="relative z-10 w-full max-w-sm bg-white text-[#0B0B0C] h-full flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between px-7 py-5 border-b border-zinc-200">
                  <div className="flex items-center gap-3">
                    <SpartaImage
                      src={ORG_INFO.logoUrl}
                      alt="SPARTA logo"
                      className="w-8 h-8 object-contain"
                    />
                    <span className="font-display text-base uppercase tracking-tight">
                      {ORG_INFO.shortName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Zatvori meni"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="px-7 py-8 space-y-1">
                  {menuItems.map((item, idx) => {
                    const isActive = activePage === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.32,
                          delay: 0.06 + idx * 0.04,
                          ease: EASE_CLEAN,
                        }}
                        onClick={() => handleSelectPage(item.id)}
                        className={`w-full py-3.5 px-3 rounded-lg flex items-center justify-between text-left transition-colors cursor-pointer group ${
                          isActive
                            ? 'bg-[#0B0B0C] text-white'
                            : 'text-[#0B0B0C] hover:bg-zinc-100'
                        }`}
                      >
                        <span className="font-display text-lg uppercase tracking-tight">
                          {item.label}
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                            isActive ? 'text-white' : 'text-zinc-400'
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              <div className="px-7 py-6 border-t border-zinc-200 text-sm text-zinc-600 space-y-1.5">
                <p className="font-semibold text-[#0B0B0C]">{ORG_INFO.city}</p>
                <p>
                  <a
                    href={whatsAppUrl(ORG_INFO.phoneHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${ORG_INFO.phoneDisplay}`}
                    className="hover:text-[#0B0B0C] tabular-nums"
                  >
                    {ORG_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="truncate">
                  <a href={`mailto:${ORG_INFO.email}`} className="hover:text-[#0B0B0C]">
                    {ORG_INFO.email}
                  </a>
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
