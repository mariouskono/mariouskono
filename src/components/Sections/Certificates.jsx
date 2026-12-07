import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certificates } from '../../data/content';
import { Award, ChevronDown, ChevronUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_VISIBLE_COUNT = 6;

const CertCard = ({ cert }) => {
  const cardClasses = `h-full group bg-[#f4efe6] p-5 md:p-8 rounded-none border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] md:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-2 hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] md:hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] hover:bg-[#4ade80] transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
    cert.link ? 'hover-target' : ''
  }`;

  const cardBody = (
    <>
      {/* Single Responsive Decorative Background Icon */}
      <div
        className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-all duration-300 transform group-hover:scale-150 group-hover:rotate-12 pointer-events-none"
        aria-hidden="true"
      >
        <Award strokeWidth={1} className="text-slate-900 w-20 h-20 md:w-[120px] md:h-[120px]" />
      </div>

      <div>
        {/* Single Responsive Icon Badge */}
        <div className="mb-4 md:mb-6 p-2.5 md:p-4 bg-slate-900 rounded-none text-[#f4efe6] inline-block transition-colors duration-300">
          <Award strokeWidth={2} className="w-5 h-5 md:w-7 md:h-7" aria-hidden="true" />
        </div>

        <h3 className="font-black font-display text-slate-900 text-base md:text-2xl uppercase leading-tight mb-1.5 md:mb-2 relative z-10">
          {cert.title}
        </h3>
        <p className="text-xs text-slate-800 font-bold font-mono relative z-10 uppercase">
          {cert.issuer}
        </p>
      </div>

      <p className="text-xs text-slate-900 font-mono mt-5 md:mt-8 pt-3 md:pt-4 border-t-4 border-slate-900 relative z-10 font-black tracking-widest uppercase">
        {cert.date}
      </p>
    </>
  );

  return (
    <div className="cert-wrapper h-full">
      {cert.link ? (
        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className={cardClasses}
        >
          {cardBody}
        </a>
      ) : (
        <div className={cardClasses}>{cardBody}</div>
      )}
    </div>
  );
};

const Certificates = () => {
  const containerRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificates
    : certificates.slice(0, INITIAL_VISIBLE_COUNT);

  useGSAP(() => {
    gsap.from('.cert-header', {
      scrollTrigger: {
        trigger: '.cert-header',
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from('.cert-wrapper', {
      scrollTrigger: {
        trigger: '.cert-grid',
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  // Refresh ScrollTrigger accurately once expanded/collapsed DOM commits
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [showAll]);

  return (
    <section id="certificates" ref={containerRef} className="relative z-10 py-16 md:py-32 bg-[#e8e2d7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section Header */}
        <div className="cert-header flex items-center gap-3 md:gap-4 mb-10 md:mb-20">
          <span className="text-slate-900 font-mono text-base md:text-xl font-bold">04.</span>
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-black text-slate-900 tracking-tighter uppercase">
            Certificates
          </h2>
          <div className="h-[4px] flex-grow bg-slate-900 ml-4 md:ml-12 max-w-[120px] md:max-w-[300px]"></div>
        </div>

        {/* Grid Container — conditional rendering eliminates hidden keyboard focus trap */}
        <div className="cert-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10">
          {visibleCertificates.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>

        {/* Show More Button */}
        {certificates.length > INITIAL_VISIBLE_COUNT && (
          <div className="text-center mt-8 md:mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 min-h-[48px] bg-[#f4efe6] border-4 border-slate-900 text-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] rounded-none font-mono text-sm font-black uppercase transition-all duration-500 hover-target w-full sm:w-auto justify-center"
            >
              <div className="absolute inset-0 bg-slate-900 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>

              <span className="relative z-10 flex items-center gap-2 group-hover:text-[#f4efe6] transition-colors duration-500">
                {showAll ? 'Show Less' : `Show More (${certificates.length - INITIAL_VISIBLE_COUNT} more)`}
                {showAll ? (
                  <ChevronUp size={18} strokeWidth={3} aria-hidden="true" />
                ) : (
                  <ChevronDown size={18} strokeWidth={3} aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
