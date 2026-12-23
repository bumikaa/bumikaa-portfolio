import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageRoute } from '../data/portfolio';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ activeRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLink = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || mobileOpen || activeRoute !== 'home'
          ? 'border-hairline bg-[#fafafa]/95 backdrop-blur-md'
          : 'border-transparent bg-[#fafafa]/85 backdrop-blur-sm'
      }`}
    >
      <div className="flex h-20 w-full items-center justify-between px-6 sm:px-10 lg:px-[4.8%]">
      <div className="flex h-20 w-full items-center justify-between px-6 sm:px-10 lg:px-[4.8%]">
        <a
          href="#/"
          onClick={(e) => handleLink(e, 'home')}
          className="font-display text-[16px] font-semibold tracking-[0.06em] text-[#0a0a0a] transition-opacity hover:opacity-70"
        >
          BUMIKAA V
        </a>

        {/* Desktop navigation — fits cleanly side-by-side from md (768px) upward */}
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex lg:gap-[3vw]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => handleLink(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-mono text-[13px] tracking-[0.18em] transition-colors ${
                  isActive ? 'font-medium text-[#0a0a0a]' : 'text-[#525252] hover:text-[#0a0a0a]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[7px] h-[1.5px] bg-[#0a0a0a]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-[#fafafa] text-ink transition-colors hover:border-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-[#fafafa] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-6 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleLink(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between border-b border-hairline/70 py-3.5 font-mono text-xs tracking-[0.14em] last:border-b-0 ${
                      isActive ? 'font-medium text-ink' : 'text-muted'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">{isActive ? '●' : '→'}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
