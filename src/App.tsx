/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  DEFAULT_SITE_CONTENT,
  NAV_ITEMS,
  normalizeSiteContent,
  type PageId,
  type SiteContent,
} from './data/spartaData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { MapAndFooter } from './components/MapAndFooter';
import { FriendsSection } from './components/FriendsSection';
import { LoadingScreen, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MissionPage } from './pages/MissionPage';
import { TeamsPage } from './pages/TeamsPage';
import { ActionsPage } from './pages/ActionsPage';
import { MediaPage } from './pages/MediaPage';
import { ContactPage } from './pages/ContactPage';

// Admin panel se učitava samo kad se otvori — posjetioci ga ne preuzimaju.
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((module) => ({ default: module.AdminPage }))
);

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;
const ADMIN_SESSION_KEY = 'sparta-admin-session';

interface AdminSession {
  token: string;
  email: string;
  expiresAt: number;
}

function readAdminSession(): AdminSession | null {
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as AdminSession;
    if (!session.token || !session.email || session.expiresAt < Date.now()) {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

function writeAdminSession(session: AdminSession | null) {
  try {
    if (session) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    /* sessionStorage nije dostupan — prijava traje do zatvaranja taba */
  }
}

function tokenExpiry(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' ? payload.exp : Date.now() + 8 * 3600_000;
  } catch {
    return Date.now() + 8 * 3600_000;
  }
}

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

  const [siteContent, setSiteContent] = useState<SiteContent>(() => normalizeSiteContent(DEFAULT_SITE_CONTENT));
  const [adminToken, setAdminToken] = useState<string | null>(() => readAdminSession()?.token ?? null);
  const [adminEmail, setAdminEmail] = useState<string | null>(() => readAdminSession()?.email ?? null);

  useEffect(() => {
    let active = true;
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setSiteContent(normalizeSiteContent(data));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Ako admin sakrije prijatelje, nestaju i iz menija, a stari link vodi na početnu.
  const hiddenPages: PageId[] = siteContent.friends.visible ? [] : ['prijatelji'];
  const shownPage: PageId = hiddenPages.includes(activePage) ? 'pocetna' : activePage;

  const handleAdminLogin = (tok: string, mail: string) => {
    setAdminToken(tok);
    setAdminEmail(mail);
    writeAdminSession({ token: tok, email: mail, expiresAt: tokenExpiry(tok) });
  };

  const handleAdminLogout = () => {
    setAdminToken(null);
    setAdminEmail(null);
    writeAdminSession(null);
  };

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
          hiddenPages={hiddenPages}
          activePage={shownPage}
          onNavigate={(page) => handleNavigate(page)}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <main className="flex-1">
          <ErrorBoundary resetKey={activePage}>
          <AnimatePresence mode="wait">
            <motion.div
              key={shownPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_CLEAN }}
            >
              {shownPage === 'pocetna' && (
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
              {activePage === 'humanitarne-akcije' && (
                <ActionsPage content={siteContent} onNavigate={handleNavigate} />
              )}
              {activePage === 'slike-i-snimci' && (
                <MediaPage content={siteContent} onNavigate={handleNavigate} />
              )}
              {shownPage === 'prijatelji' && (
                <FriendsSection content={siteContent} onNavigate={handleNavigate} asPage />
              )}
              {activePage === 'kontakt' && (
                <ContactPage content={siteContent} defaultTopic={contactTopic} />
              )}
              {activePage === 'admin' && (
                <Suspense
                  fallback={
                    <div className="min-h-[60vh] flex items-center justify-center text-sm text-zinc-500">
                      Učitavanje admin panela…
                    </div>
                  }
                >
                <AdminPage
                  content={siteContent}
                  token={adminToken}
                  adminEmail={adminEmail}
                  onLoginSuccess={handleAdminLogin}
                  onLogout={handleAdminLogout}
                  onContentSaved={(next) => setSiteContent(normalizeSiteContent(next))}
                  onNavigate={(page) => handleNavigate(page)}
                />
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
          </ErrorBoundary>
        </main>

        {activePage !== 'admin' && (
          <ErrorBoundary resetKey={activePage}>
          <MapAndFooter
            orgInfo={siteContent.orgInfo}
            hiddenPages={hiddenPages}
            onNavigate={(page) => handleNavigate(page)}
            adminToken={adminToken}
            onAdminLoginSuccess={handleAdminLogin}
          />
          </ErrorBoundary>
        )}
      </div>
    </MotionConfig>
  );
}
