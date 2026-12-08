import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const NAV_ITEMS = [
  { label: 'Home', to: '/', sectionId: 'home', type: 'section' },
  { label: 'About ACM', to: '/#about', sectionId: 'about', type: 'section' },
  { label: 'Our Journey', to: '/#our-journey', sectionId: 'our-journey', type: 'section' },
  { label: 'Events', to: '/events', sectionId: 'events', type: 'route' },
  { label: 'Achievements', to: '/#achievements', sectionId: 'achievements', type: 'section' },
  { label: 'Team', to: '/our-team', sectionId: 'team', type: 'route' },
  { label: 'Gallery', to: '/#gallery', sectionId: 'gallery', type: 'section' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact', type: 'section' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();

  const currentRouteKey = `${location.pathname}${location.hash}`;
  const mobileOpen = openRouteKey === currentRouteKey;
  const closeMobileMenu = () => setOpenRouteKey(null);
  const toggleMobileMenu = () =>
    setOpenRouteKey((prev) => (prev === currentRouteKey ? null : currentRouteKey));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy for active section on Homepage
  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const sectionIds = ['home', 'about', 'our-journey', 'events', 'achievements', 'team', 'gallery', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenRouteKey(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const isNavActive = (item) => {
    if (item.label === 'Events') {
      return (
        location.pathname.startsWith('/events') ||
        location.pathname === '/past-events' ||
        location.pathname === '/upcoming-events' ||
        (location.pathname === '/' && activeSection === 'events')
      );
    }
    if (item.label === 'Team') {
      return (
        location.pathname === '/our-team' ||
        (location.pathname === '/' && activeSection === 'team')
      );
    }
    if (item.label === 'Achievements' && location.pathname === '/achievements') {
      return true;
    }
    if (item.label === 'Gallery' && location.pathname === '/gallery') {
      return true;
    }
    if (location.pathname === '/') {
      return activeSection === item.sectionId;
    }
    return false;
  };

  const handleNavClick = (event, item) => {
    closeMobileMenu();

    if (item.type === 'route') {
      return;
    }

    event.preventDefault();
    if (item.sectionId === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setActiveSection('home');
      } else {
        navigate('/');
      }
      return;
    }

    if (location.pathname === '/') {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        setActiveSection(item.sectionId);
      }
    } else {
      navigate(item.to);
    }
  };

  const handleJoinClick = () => {
    closeMobileMenu();
    if (location.pathname === '/') {
      const target = document.getElementById('join');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    } else {
      navigate('/#join');
    }
  };

  return (
    <header>
      <motion.nav
        aria-label="Primary navigation"
        initial={prefersReducedMotion ? false : { y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-black/75 backdrop-blur-2xl border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-black/65 to-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-5 md:px-10 flex justify-between items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
            aria-label="ACM Shivalik Home"
          >
            <img
              src="/logo.png"
              alt="Shivalik College ACM Student Chapter Logo"
              className="h-12 md:h-14 w-auto object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="text-lg md:text-xl font-heading font-black tracking-widest text-white leading-none">
                ACM
              </span>
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.2em] text-secondary leading-none mt-1 uppercase">
                Shivalik
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 font-medium text-sm">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-1.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-secondary rounded ${
                      active ? 'text-white font-semibold' : 'text-muted hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleJoinClick}
              className="bg-white/10 hover:bg-primary/80 border border-white/20 hover:border-primary px-5 py-2 rounded-full text-sm font-semibold text-white transition-all backdrop-blur-md cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
            >
              Join ACM
            </button>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-xl glass border border-white/15 flex items-center justify-center text-white hover:border-secondary transition-colors cursor-pointer"
          >
            {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#050811]/95 backdrop-blur-2xl"
            >
              <div className="container mx-auto px-6 py-5 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item);
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                        active
                          ? 'bg-primary/20 text-white border border-primary/40'
                          : 'text-muted hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={handleJoinClick}
                  className="mt-2 w-full py-3 rounded-xl bg-gradient-premium text-white font-semibold text-sm cursor-pointer"
                >
                  Join ACM Chapter
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default Navbar;
