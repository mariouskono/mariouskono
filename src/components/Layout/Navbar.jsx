import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [isDesktopHovered, setIsDesktopHovered] = useState(false);

  const desktopNavRef = useRef(null);
  const mobileNavRef = useRef(null);

  const isDesktopVisible = isDesktopMenuOpen || isDesktopHovered;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll only when mobile drawer is open; restore '' so CSS overflow-x: clip stays intact
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [isMobileMenuOpen]);

  // Close menus on Escape key or outside click/tap
  useEffect(() => {
    if (!isDesktopVisible && !isMobileMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDesktopMenuOpen(false);
        setIsDesktopHovered(false);
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (
        desktopNavRef.current &&
        !desktopNavRef.current.contains(e.target) &&
        isDesktopVisible
      ) {
        setIsDesktopMenuOpen(false);
        setIsDesktopHovered(false);
      }
      if (
        mobileNavRef.current &&
        !mobileNavRef.current.contains(e.target) &&
        isMobileMenuOpen
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isDesktopVisible, isMobileMenuOpen]);

  const navLinks = [
    { name: 'About Me', href: '#about' },
    { name: 'Experiences', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleDesktopButtonClick = () => {
    if (isDesktopMenuOpen) {
      setIsDesktopMenuOpen(false);
      setIsDesktopHovered(false);
    } else {
      setIsDesktopMenuOpen(true);
    }
  };

  const handleDesktopBlur = (e) => {
    if (desktopNavRef.current && !desktopNavRef.current.contains(e.relatedTarget)) {
      setIsDesktopMenuOpen(false);
      setIsDesktopHovered(false);
    }
  };

  const handleNavClick = (e, href, isMobile = false) => {
    e.preventDefault();
    setIsDesktopMenuOpen(false);
    setIsDesktopHovered(false);
    setIsMobileMenuOpen(false);
    e.currentTarget?.blur?.();

    const scrollToTarget = () => {
      const targetElement = document.querySelector(href);
      if (!targetElement) return;

      if (window.__lenis) {
        window.__lenis.start();
        window.__lenis.scrollTo(targetElement, { duration: 1.1 });
      } else {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (isMobile) {
      setTimeout(scrollToTarget, 150);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f4efe6] border-b-4 border-slate-900 py-3 md:py-4 shadow-[0px_4px_0px_0px_rgba(15,23,42,1)]'
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center relative">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', false)}
          className="text-xl md:text-2xl font-display font-black tracking-tighter text-slate-900 z-50 relative hover-target uppercase"
        >
          Marr<span className="text-[#f97316]">.</span>
        </a>

        <nav aria-label="Main Navigation" className="flex items-center">
          {/* ── DESKTOP & TABLET NAV (md+) — seamless mouse hover + tap/keyboard toggle ── */}
          <div
            ref={desktopNavRef}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsDesktopHovered(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setIsDesktopHovered(false);
            }}
            onBlur={handleDesktopBlur}
            className="hidden md:flex items-center z-50 relative"
          >
            <button
              type="button"
              onClick={handleDesktopButtonClick}
              className="p-2 text-slate-900 flex items-center transition-all duration-300 relative hover-target ml-4 border-2 border-slate-900 bg-[#4ade80] shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isDesktopVisible}
              aria-controls="desktop-nav-menu"
            >
              <span
                className={`font-mono text-xs md:text-sm font-black uppercase tracking-widest overflow-hidden transition-all duration-500 flex items-center whitespace-nowrap ${
                  isDesktopVisible
                    ? 'max-w-[100px] opacity-100 mr-3'
                    : 'max-w-0 opacity-0'
                }`}
              >
                Navigation
              </span>

              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="w-6 h-4 relative flex flex-col justify-between">
                  <span
                    className={`w-full h-[2px] bg-current transform transition-all duration-300 origin-center ${
                      isDesktopMenuOpen
                        ? 'rotate-45 translate-y-[7px]'
                        : isDesktopHovered
                        ? 'w-3/4 ml-auto'
                        : ''
                    }`}
                  ></span>
                  <span
                    className={`w-full h-[2px] bg-current transition-all duration-300 ${
                      isDesktopMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                    }`}
                  ></span>
                  <span
                    className={`w-full h-[2px] bg-current transform transition-all duration-300 origin-center ${
                      isDesktopMenuOpen
                        ? '-rotate-45 -translate-y-[7px]'
                        : isDesktopHovered
                        ? 'w-1/2 ml-auto'
                        : ''
                    }`}
                  ></span>
                </div>
              </div>
            </button>

            {/* Invisible pt-4 hover bridge prevents dead-zone gap between button and dropdown */}
            <div
              id="desktop-nav-menu"
              className={`absolute top-full right-0 pt-4 transition-all duration-300 origin-top-right ${
                isDesktopVisible
                  ? 'scale-100 opacity-100 visible pointer-events-auto'
                  : 'scale-95 opacity-0 invisible pointer-events-none'
              }`}
            >
              <div className="w-72 md:w-80 bg-[#f4efe6] border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] p-4">
                <ul className="flex flex-col gap-2 group/list">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        tabIndex={isDesktopVisible ? 0 : -1}
                        onClick={(e) => handleNavClick(e, link.href, false)}
                        className="group/item block px-4 py-3 text-lg font-display font-black uppercase text-slate-900 hover:bg-[#38bdf8] border-2 border-transparent hover:border-slate-900 transition-all duration-200 hover-target overflow-hidden"
                      >
                        <span className="block relative overflow-hidden h-7">
                          <span className="block transition-transform duration-300 group-hover/item:-translate-y-full">
                            {link.name}
                          </span>
                          <span className="absolute top-0 left-0 block transition-transform duration-300 translate-y-full group-hover/item:translate-y-0 text-slate-900">
                            {link.name}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ── MOBILE NAV (< md) — click/toggle-based ── */}
          <div
            ref={mobileNavRef}
            className="flex md:hidden items-center z-50 relative"
          >
            {/* Hamburger / Close button — 44×44px touch target + explicit text-slate-900 contrast */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="flex items-center justify-center text-slate-900 transition-all duration-300 hover-target ml-4 border-2 border-slate-900 bg-[#4ade80] shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
              style={{ minWidth: 44, minHeight: 44, padding: '0.5rem' }}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              <div className="relative w-6 h-5 flex flex-col justify-between">
                <span
                  className={`w-full h-[2px] bg-current transform transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-[9px]' : ''
                  }`}
                />
                <span
                  className={`w-full h-[2px] bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`w-full h-[2px] bg-current transform transition-all duration-300 origin-center ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''
                  }`}
                />
              </div>
            </button>

            {/* Mobile Dropdown */}
            <div
              id="mobile-nav-menu"
              className={`absolute top-full right-0 mt-3 bg-[#f4efe6] border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] p-3 transition-all duration-300 origin-top-right ${
                isMobileMenuOpen
                  ? 'scale-100 opacity-100 visible pointer-events-auto'
                  : 'scale-95 opacity-0 invisible pointer-events-none'
              }`}
              style={{ width: 'min(72vw, 300px)' }}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      onClick={(e) => handleNavClick(e, link.href, true)}
                      className="flex items-center px-4 py-3 text-sm font-display font-black uppercase text-slate-900 hover:bg-[#38bdf8] border-2 border-transparent hover:border-slate-900 transition-all duration-200 hover-target"
                      style={{ minHeight: 44 }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
