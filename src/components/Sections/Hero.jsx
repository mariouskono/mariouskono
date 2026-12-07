import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import profileImg from '../../assets/images/pp-noback.webp';

const Hero = () => {
  const containerRef = useRef(null);
  const floatingElementsRef = useRef([]);

  useGSAP(() => {
    // Animate the main title letters on load
    gsap.from('.hero-letter', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.05,
      ease: 'power4.out',
      delay: 0.2,
    });

    // Animate profile image
    gsap.from('.hero-profile', {
      y: -50,
      scale: 0.8,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1.7)',
      delay: 0.1,
    });

    // Reactive floating animations for background text — desktop only
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      floatingElementsRef.current.filter(Boolean).forEach((el, index) => {
        gsap.to(el, {
          y: 'random(-35, 35)',
          x: 'random(-35, 35)',
          rotation: 'random(-12, 12)',
          duration: 'random(3, 6)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.2,
        });
      });
    });
  }, { scope: containerRef });

  const title = "BERTNARDO MARIO USKONO".split(' ');

  const floatingLabels = [
    { text: "DATA SCIENTIST", style: { top: "14%", left: "5%" } },
    { text: "ML ENGINEER", style: { top: "18%", right: "4%" } },
    { text: "AI ENGINEER", style: { bottom: "22%", left: "6%" } },
    { text: "CHILL GUY", style: { bottom: "24%", right: "6%" } },
    { text: "WEB DEV", style: { top: "45%", right: "5%" } },
    { text: "LIVERPOOL F.C FANS", style: { top: "46%", left: "4%" } },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-cream-50 pt-20 pb-24 md:pt-24 md:pb-28"
    >
      {/* Floating Background Elements — hidden on mobile, right-anchored on right side to avoid edge clipping */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block" aria-hidden="true">
        {floatingLabels.map((label, i) => (
          <div
            key={label.text}
            ref={(el) => {
              floatingElementsRef.current[i] = el;
            }}
            className="floating-label absolute whitespace-nowrap text-xl md:text-2xl lg:text-4xl xl:text-5xl font-display font-black text-slate-900/15 select-none"
            style={label.style}
          >
            {label.text}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-30 container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        {/* Profile Image */}
        <div className="hero-profile relative w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-slate-900 mb-5 md:mb-10 bg-[#4ade80]">
          <img
            src={profileImg}
            alt="Bertnardo Mario Uskono - Informatics Engineering Instructor and AI Engineer"
            width={512}
            height={460}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>

        {/* Massive Title — bounded fluid scale across 360px to Ultrawide */}
        <h1
          className="flex flex-wrap justify-center gap-x-2 md:gap-x-4 gap-y-1 md:gap-y-0 max-w-full mx-auto font-display font-black leading-[0.9] tracking-tighter text-slate-900 uppercase overflow-hidden"
          style={{ fontSize: 'clamp(2.25rem, 7.5vw, 6.5rem)' }}
        >
          {title.map((word, wordIndex) => (
            <div key={wordIndex} className="overflow-hidden flex">
              {word.split('').map((letter, letterIndex) => (
                <span key={letterIndex} className="hero-letter inline-block">
                  {letter}
                </span>
              ))}
            </div>
          ))}
        </h1>
      </div>

      {/* Explore Button — safe clearance from headline & mobile browser bars */}
      <a
        href="#about"
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 group overflow-hidden inline-flex items-center justify-center px-5 py-3 md:px-8 md:py-4 bg-slate-900 text-[#f4efe6] rounded-none font-mono text-xs md:text-sm font-black uppercase tracking-widest hover:scale-105 transition-transform hover-target border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] z-40 whitespace-nowrap"
        style={{ minHeight: 44 }}
      >
        <div className="absolute inset-0 bg-[#38bdf8] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>

        <span className="relative z-10 flex items-center">
          <span className="block relative overflow-hidden h-5">
            <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
              Explore Sections
            </span>
            <span className="absolute top-0 left-0 block transition-transform duration-500 ease-expo translate-y-full group-hover:translate-y-0 text-slate-900">
              Explore Sections
            </span>
          </span>
        </span>
      </a>
    </section>
  );
};

export default Hero;
