/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  DEFAULT_SITE_CONTENT,
  NAV_ITEMS,
  type PageId,
  type SiteContent,
} from './data/spartaData';
import { Navbar } from './components/Navbar';
import { MapAndFooter } from './components/MapAndFooter';
import { LoadingScreen, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MissionPage } from './pages/MissionPage';
import { TeamsPage } from './pages/TeamsPage';
import { MediaPage } from './pages/MediaPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

function getPageFromLocation(): PageId {
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  const pathRaw = window.location.pathname.replace(/^\/+/, '').trim();
  const candidate = (hashRaw || pathRaw) as PageId;
  const validIds: PageId[] = [...NAV_ITEMS.map((item) => item.id), 'admin'];
  return validIds.includes(candidate) ? candidate : 'pocetna';
}

export default function App() {
  const [introDone, setIntroDone] = useState(() => getPageFromLocation() === 'admin');
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromLocation());
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string>('Opšti upit');

  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setSiteContent(data as SiteContent);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromLocation());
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
      {!introDone && (
        <LoadingScreen
          orgInfo={siteContent.orgInfo}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <div className="min-h-screen flex flex-col bg-white text-[#0B0B0C]">
        <ScrollProgressBar />

        <Navbar
          orgInfo={siteContent.orgInfo}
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
              {activePage === 'pocetna' && (
                <HomePage content={siteContent} onNavigate={handleNavigate} />
              )}
              {activePage === 'o-organizaciji' && (
                <AboutPage content={siteContent} onNavigate={handleNavigate} />
              )}
              {activePage === 'misija' && (
                <MissionPage content={siteContent} onNavigate={handleNavigate} />
              )}
              {activePage === 'timovi' && (
                <TeamsPage content={siteContent} onNavigate={handleNavigate} />
              )}
              {activePage === 'slike-i-snimci' && <MediaPage content={siteContent} />}
              {activePage === 'kontakt' && (
                <ContactPage content={siteContent} defaultTopic={contactTopic} />
              )}
              {activePage === 'admin' && (
                <AdminPage
                  content={siteContent}
                  token={adminToken}
                  adminEmail={adminEmail}
                  onLoginSuccess={(tok, mail) => {
                    setAdminToken(tok);
                    setAdminEmail(mail);
                  }}
                  onLogout={() => {
                    setAdminToken(null);
                    setAdminEmail(null);
                  }}
                  onContentSaved={(next) => setSiteContent(next)}
                  onNavigate={(page) => handleNavigate(page)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {activePage !== 'admin' && (
          <MapAndFooter
            orgInfo={siteContent.orgInfo}
            onNavigate={(page) => handleNavigate(page)}
            adminToken={adminToken}
            onAdminLoginSuccess={(tok, mail) => {
              setAdminToken(tok);
              setAdminEmail(mail);
            }}
          />
        )}
      </div>
    </MotionConfig>
  );
}
