import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE, type PageRoute } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CredentialsPage } from './pages/CredentialsPage';
import { ContactPage } from './pages/ContactPage';

const EASE = [0.22, 1, 0.36, 1] as const;

function getRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const match = NAV_ITEMS.find((item) => item.id === raw);
  return match ? match.id : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 20);
  }, []);

  const pageTitleMap: Record<PageRoute, string> = {
    home: 'Bumikaa V — Aspiring Forward Deployed Engineer',
    about: 'About — Bumikaa V',
    projects: 'Projects — Bumikaa V',
    credentials: 'Credentials — Bumikaa V',
    contact: 'Contact — Bumikaa V',
  };

  useEffect(() => {
    document.title = pageTitleMap[route];
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-ink">
      <Navbar activeRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={route}
            initial={route === 'home' ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {route === 'home' && <HomePage onNavigate={navigate} />}
            {route === 'about' && <AboutPage onNavigate={navigate} />}
            {route === 'projects' && <ProjectsPage />}
            {route === 'credentials' && <CredentialsPage />}
            {route === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {route !== 'home' ? (
        <footer className="border-t border-hairline py-7">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-xs text-subtle sm:flex-row sm:items-center md:px-10">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.university}
            </p>
            <div className="flex items-center gap-5 font-mono text-[11px]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                Gmail
              </a>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
