/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { NAV_ITEMS, PageId } from './data/spartaData';
import { Navbar } from './components/Navbar';
import { MapAndFooter } from './components/MapAndFooter';
import { LoadingScreen, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MissionPage } from './pages/MissionPage';
import { TeamsPage } from './pages/TeamsPage';
import { MediaPage } from './pages/MediaPage';
import { ContactPage } from './pages/ContactPage';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  const validIds = NAV_ITEMS.map((item) => item.id);
  return validIds.includes(raw) ? raw : 'pocetna';
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string>('Opšti upit');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, topic?: string) => {
    if (topic) {
      setContactTopic(topic);
    } else if (page === 'kontakt') {
      setContactTopic('Opšti upit');
    }
    setActivePage(page);
    const targetHash = page === 'pocetna' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {!introDone && <LoadingScreen onComplete={() => setIntroDone(true)} />}

      <div className="min-h-screen flex flex-col bg-white text-[#0B0B0C]">
        <ScrollProgressBar />

        <Navbar
          activePage={activePage}
          onNavigate={(page) => handleNavigate(page)}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_CLEAN }}
            >
              {activePage === 'pocetna' && <HomePage onNavigate={handleNavigate} />}
              {activePage === 'o-organizaciji' && <AboutPage onNavigate={handleNavigate} />}
              {activePage === 'misija' && <MissionPage onNavigate={handleNavigate} />}
              {activePage === 'timovi' && <TeamsPage onNavigate={handleNavigate} />}
              {activePage === 'slike-i-snimci' && <MediaPage />}
              {activePage === 'kontakt' && <ContactPage defaultTopic={contactTopic} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <MapAndFooter onNavigate={(page) => handleNavigate(page)} />
      </div>
    </MotionConfig>
  );
}
