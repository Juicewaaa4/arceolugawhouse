import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Branches', href: '#branches' },
  { label: 'Contact', href: '#contact' },
];

// ── Scroll Progress Bar ────────────────────────────────────────
function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-1" style={{ background: 'rgba(0,0,0,0.08)' }}>
      <motion.div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #F7941D, #3CB043, #F7941D)',
          backgroundSize: '200% 100%',
          boxShadow: '0 0 8px rgba(247,148,29,0.6)',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 0%'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <ProgressBar />

      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-1 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          boxShadow: scrolled ? '0 4px 30px rgba(247,148,29,0.1)' : 'none',
          fontFamily: 'var(--font-body)',
        }}
      >
        <div className="container-center">
          <div className="flex items-center justify-between h-[72px]">

            {/* Logo */}
            <a href="#home" onClick={(e) => handleNav(e, '#home')} className="flex items-center gap-3 group flex-shrink-0">
              <img
                src="/logo/arceologo.jpg"
                alt="Arceo's Sarap Lugaw House"
                className="h-12 w-12 rounded-full object-cover ring-2 transition-all duration-300 shadow-md"
                style={{ ringColor: scrolled ? '#F7941D' : 'rgba(247,148,29,0.5)' }}
              />
              <div className="hidden sm:block leading-tight">
                <p className="text-base font-black" style={{ fontFamily: 'var(--font-display)', color: '#F7941D', lineHeight: 1.1 }}>ARCEO'S</p>
                <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#3CB043' }}>Sarap Lugaw House</p>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-2 lg:gap-6">
              {navLinks.map((link) => {
                const isActive = active === link.href.replace('#', '');
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="relative px-2 py-2 text-sm transition-colors duration-300 inline-block font-bold group"
                      style={{
                        color: isActive ? '#F7941D' : '#4B5563',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      <span className="relative z-10 group-hover:text-[#F7941D] transition-colors">{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full"
                          style={{ background: '#F7941D' }}
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Order Now CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-black shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #F7941D, #d97b0e)', fontFamily: 'var(--font-display)' }}
            >
              🍲 Order Now
            </a>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-xl transition-colors"
              style={{ color: '#1A1A1A' }}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[73px] left-0 right-0 z-40 shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.99)', backdropFilter: 'blur(20px)', borderBottom: '3px solid #F7941D' }}
          >
            <ul className="flex flex-col py-4 px-5 gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="block py-3 px-4 rounded-xl text-base font-bold text-[#1A1A1A] transition-all"
                    style={{ fontFamily: 'var(--font-display)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#FDF6EC'; e.currentTarget.style.color = '#F7941D'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1A1A1A'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 pb-1">
                <a
                  href="#contact"
                  onClick={(e) => handleNav(e, '#contact')}
                  className="block text-center py-3 rounded-full text-white font-black shadow-md"
                  style={{ background: 'linear-gradient(135deg, #F7941D, #d97b0e)', fontFamily: 'var(--font-display)' }}
                >
                  🍲 Order Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
