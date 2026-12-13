import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee, ChevronDown, Globe, Moon, Sun } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { Lang } from '@/data/content';
import { content } from '@/data/content';

const navItems = [
  { to: '/', en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' },
  { to: '/about', en: 'About Us', mr: 'आमच्याविषयी', hi: 'हमारे बारे में' },
  { to: '/menu', en: 'Menu', mr: 'मेनू', hi: 'मेन्यू' },
  { to: '/gallery', en: 'Gallery', mr: 'गॅलरी', hi: 'गैलरी' },
  { to: '/facilities', en: 'Facilities', mr: 'सुविधा', hi: 'सुविधाएँ' },
  { to: '/contact', en: 'Contact', mr: 'संपर्क', hi: 'संपर्क' },
];

const languages: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const { lang, setLang, t } = useI18n();
  const location = useLocation();

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.classList.toggle('dark', nextIsDark);
    localStorage.setItem('cafe-theme', nextIsDark ? 'dark' : 'light');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-soft'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span
              className={`grid place-items-center w-10 h-10 rounded-full transition-colors ${
                scrolled ? 'bg-coffee-600 text-cream' : 'bg-cream/15 text-cream backdrop-blur'
              }`}
            >
              <Coffee className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <span
              className={`font-display text-xl sm:text-2xl font-semibold tracking-wide transition-colors ${
                scrolled ? 'text-coffee-600' : 'text-cream'
              }`}
            >
              {content.cafeName}
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? scrolled
                        ? 'text-cream'
                        : 'text-cream'
                      : scrolled
                        ? 'text-charcoal/80 hover:text-coffee-600 hover:bg-beige/60'
                        : 'text-cream/90 hover:text-cream hover:bg-cream/15'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`absolute inset-0 rounded-full -z-10 ${
                          scrolled ? 'bg-coffee-600' : 'bg-cream/20 backdrop-blur'
                        }`}
                      />
                    )}
                    {item[lang] ?? item.en}
                  </>
                )}
              </NavLink>
            ))}

            {/* Language switcher */}
            <div className="relative ml-2">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-charcoal/80 hover:bg-beige/60'
                    : 'text-cream/90 hover:bg-cream/15'
                }`}
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" />
                {lang === 'en' ? 'EN' : lang === 'mr' ? 'मराठी' : 'हिंदी'}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lift border border-beige/60 overflow-hidden"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setLangOpen(false);
                        }}
                        className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          lang === l.code
                            ? 'bg-beige/60 text-coffee-600 font-medium'
                            : 'text-charcoal/80 hover:bg-cream'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-pressed={isDark}
              className={`ml-1 grid place-items-center w-10 h-10 rounded-full transition-colors ${
                scrolled
                  ? 'text-charcoal/80 hover:bg-beige/60'
                  : 'text-cream/90 hover:bg-cream/15'
              }`}
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="ml-3 inline-flex items-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              {t({ en: 'Order on WhatsApp', mr: 'व्हॉट्सॲवर ऑर्डर', hi: 'व्हाट्सएप पर ऑर्डर' })}
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-pressed={isDark}
              className={`grid place-items-center w-11 h-11 rounded-full transition-colors ${
                scrolled ? 'text-coffee-600 hover:bg-beige/60' : 'text-cream hover:bg-cream/15'
              }`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className={`grid place-items-center w-11 h-11 rounded-full transition-colors ${
                scrolled ? 'text-coffee-600 hover:bg-beige/60' : 'text-cream hover:bg-cream/15'
              }`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-cream shadow-lift"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-coffee-600 text-cream'
                          : 'text-charcoal/85 hover:bg-beige/50'
                      }`
                    }
                  >
                    {item[lang] ?? item.en}
                  </NavLink>
                </motion.div>
              ))}
              <div className="flex items-center gap-2 pt-2 border-t border-beige/70 mt-3">
                <Globe className="w-4 h-4 text-coffee-600 shrink-0" />
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                      lang === l.code
                        ? 'bg-coffee-600 text-cream'
                        : 'bg-beige/50 text-charcoal/80'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="block text-center bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium px-5 py-3 rounded-xl transition-colors mt-3"
              >
                {t({ en: 'Order on WhatsApp', mr: 'व्हॉट्सॲवर ऑर्डर', hi: 'व्हाट्सएप पर ऑर्डर' })}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { whatsappUrl } from '@/data/content';
const whatsappLink = () => whatsappUrl();
