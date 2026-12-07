import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const containerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Horizontal pinned scroll only on desktop/tablet (md+)
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current;
      const scrollContainer = scrollContainerRef.current;
      if (!track || !scrollContainer) return;

      const getScrollAmount = () => {
        const containerWidth = scrollContainer.clientWidth;
        return Math.max(0, track.scrollWidth - containerWidth + 32);
      };

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative z-10 bg-[#f97316] overflow-x-clip md:overflow-hidden py-16 md:py-10 md:min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10 lg:px-12 w-full relative z-20">
        {/* Shared Single Semantic Section Header */}
        <div className="exp-header flex items-center gap-3 md:gap-4 mb-10 md:mb-8 lg:mb-12">
          <span className="text-slate-900 font-mono text-base md:text-xl font-bold">01.</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-black text-slate-900 tracking-tighter uppercase">
            Experience
          </h2>
          <div className="hidden md:block h-[4px] flex-grow bg-slate-900 ml-6 lg:ml-8 max-w-[300px]"></div>
        </div>

        {/* ====== DESKTOP / TABLET (md+): Horizontal Scroll Layout ====== */}
        <div
          ref={scrollContainerRef}
          className="hidden md:block horizontal-scroll-container overflow-hidden w-full relative"
        >
          <div
            ref={trackRef}
            className="horizontal-scroll-track flex flex-nowrap gap-10 md:gap-14 lg:gap-20 w-max items-start pt-6 pb-8 relative"
          >
            {/* Dynamic timeline bar matching full track width */}
            <div className="absolute top-6 left-0 right-0 h-[4px] bg-slate-900"></div>

            {experiences.map((exp) => {
              const [startPeriod, endPeriod] = exp.period.split(' - ');
              const isWideCard = exp.company.toLowerCase().includes('coding camp');

              return (
                <div
                  key={exp.id}
                  className={`exp-card-wrapper flex-shrink-0 relative group pt-12 lg:pt-14 ${
                    isWideCard
                      ? 'w-[min(85vw,620px)] lg:w-[min(74vw,680px)]'
                      : 'w-[min(82vw,540px)] lg:w-[min(68vw,600px)]'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="flex absolute top-[-14px] left-8 w-8 h-8 rounded-full bg-slate-900 items-center justify-center z-10 transition-transform duration-500 group-hover:scale-125">
                    <div className="w-3 h-3 rounded-full bg-[#f4efe6]"></div>
                  </div>
                  {/* Vertical Connector */}
                  <div className="block absolute top-[18px] left-[46px] w-[4px] h-[54px] lg:h-[62px] bg-slate-900 z-0"></div>

                  {/* Card */}
                  <div className="bg-[#f4efe6] p-6 lg:p-8 xl:p-10 border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden group/card mt-1">
                    <p className="text-2xl lg:text-4xl font-display font-black text-slate-900 mb-2 tracking-tight uppercase">
                      {startPeriod}{' '}
                      {endPeriod && (
                        <span className="text-slate-600 text-lg lg:text-2xl">to {endPeriod}</span>
                      )}
                    </p>

                    <div className="mb-5 lg:mb-6 border-b-2 border-slate-900 pb-3 lg:pb-4">
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-slate-900 mb-1 leading-tight uppercase">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-slate-600 font-bold tracking-wide text-xs lg:text-sm uppercase">
                        {exp.company}
                      </p>
                    </div>

                    <ul className="text-slate-700 space-y-2.5 lg:space-y-3 mb-6 lg:mb-8 relative z-10 font-sans font-medium">
                      {exp.description.map((point, idx) => (
                        <li key={idx} className="flex items-start text-xs lg:text-sm xl:text-base leading-relaxed">
                          <span className="text-slate-900 mr-3 mt-0.5 text-base leading-none font-bold shrink-0">→</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 relative z-10">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 lg:px-4 lg:py-2 bg-slate-900 text-[#f4efe6] text-[11px] lg:text-xs font-mono font-bold tracking-wide uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ====== MOBILE (< md): Vertical Stack Layout ====== */}
        <div className="md:hidden flex flex-col gap-6">
          {experiences.map((exp) => {
            const [startPeriod, endPeriod] = exp.period.split(' - ');

            return (
              <div
                key={exp.id}
                className="bg-[#f4efe6] p-5 border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]"
              >
                {/* Period */}
                <p className="mb-4">
                  <span className="text-2xl font-display font-black text-slate-900 tracking-tight uppercase">
                    {startPeriod}
                  </span>
                  {endPeriod && (
                    <span className="text-slate-600 text-base font-bold ml-2">
                      – {endPeriod}
                    </span>
                  )}
                </p>

                {/* Role & Company */}
                <div className="mb-4 pb-4 border-b-2 border-slate-900">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight uppercase">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-slate-600 font-bold tracking-wide text-xs uppercase">
                    {exp.company}
                  </p>
                </div>

                {/* Description */}
                <ul className="text-slate-700 space-y-3 mb-5 font-sans font-medium">
                  {exp.description.map((point, idx) => (
                    <li key={idx} className="flex items-start text-sm leading-relaxed">
                      <span className="text-slate-900 mr-3 mt-0.5 font-bold shrink-0">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-slate-900 text-[#f4efe6] text-[11px] font-mono font-bold tracking-wide uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
