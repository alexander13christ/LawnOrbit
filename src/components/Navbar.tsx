'use client';

import { useState, useEffect, useCallback } from 'react';

const navLinks = [
  { href: '#product', label: 'Product' },
  { href: '#how-it-works', label: 'How it Works' },
  { href: '#demo', label: 'Demo' },
  { href: '#pricing', label: 'Plans' },
  { href: '#contact', label: 'Contact' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    if (typeof window === 'undefined') return;

    setScrolled(window.scrollY > 10);

    const sections = navLinks.map(link => link.href.substring(1));
    const scrollPosition = window.scrollY + 100;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i]);
      if (section && section.offsetTop <= scrollPosition) {
        setActiveSection(sections[i]);
        return;
      }
    }
    setActiveSection('');
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted, handleScroll]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const section = document.getElementById(href.substring(1));
    if (section) {
      const heading = section.querySelector('h2') || section;
      const top = heading.getBoundingClientRect().top + window.pageYOffset - 150;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        mounted && scrolled
          ? 'bg-gray-950/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="18" cy="18" rx="13" ry="6" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" transform="rotate(-20 18 18)"/>
              <circle cx="18" cy="18" r="5" fill="#22c55e"/>
              <circle cx="29" cy="10" r="3.5" fill="#22c55e"/>
              <circle cx="7" cy="24" r="2" fill="#22c55e" fillOpacity="0.5"/>
            </svg>
            <span style={{ fontSize: '18px', fontWeight: '600', color: 'white', letterSpacing: '-0.3px' }}>LawnOrbit</span>
          </a>

          <div className="hidden md:flex items-center gap-1" suppressHydrationWarning>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                  mounted && activeSection === link.href.substring(1)
                    ? 'text-green-400 bg-green-400/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                suppressHydrationWarning
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-5 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-green-500/25 transition-all"
            >
              Book a Demo
            </a>
          </div>

          <button
            className="md:hidden p-2 text-gray-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-2 pt-4" suppressHydrationWarning>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    mounted && activeSection === link.href.substring(1)
                      ? 'text-green-400 bg-green-400/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  suppressHydrationWarning
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-2 px-4 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 text-sm font-semibold rounded-lg text-center"
              >
                Book a Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
