import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../../data/content';
import profileImg from '../../assets/images/profile-avatar.webp';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Desktop (md+): pin section and scrub letter color reveal + floating card
    mm.add('(min-width: 768px)', () => {
      const letters = gsap.utils.toArray('.about-letter');

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        animation: gsap.to(letters, {
          color: '#111827',
          stagger: 0.1,
          ease: 'none',
        }),
        scrub: 0.5,
      });

      gsap.from('.about-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=50%',
          scrub: 1,
        },
        y: 200,
        opacity: 0,
      });
    });

    // Mobile (< md): natural scroll flow without pinning or scroll-jacking
    mm.add('(max-width: 767px)', () => {
      gsap.from('.about-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    });
  }, { scope: containerRef });

  const title = "ABOUT ME";

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-fit py-16 md:py-0 md:h-screen w-full bg-[#f4efe6] overflow-x-clip md:overflow-hidden flex flex-col md:flex-row items-center justify-center"
    >
      {/* Massive Background Heading — semantic h2, bounded fluid scale */}
      <h2
        ref={textRef}
        aria-label="About Me"
        className="relative md:absolute md:inset-0 mb-6 md:mb-0 flex items-center justify-center w-full font-display font-black leading-[0.85] tracking-tighter uppercase select-none z-0 px-4"
        style={{ fontSize: 'clamp(2.5rem, 13vw, 11rem)' }}
      >
        <span className="flex flex-wrap justify-center gap-x-[3vw]" aria-hidden="true">
          {title.split(' ').map((word, wordIndex) => (
            <span key={wordIndex} className="flex">
              {word.split('').map((char, charIndex) => (
                <span
                  key={charIndex}
                  className="about-letter text-slate-900 md:text-[#e8e2d7]"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </span>
      </h2>

      {/* Floating Info Card — responsive padding & natural height on mobile */}
      <div className="about-card relative z-10 bg-[#f4efe6] p-5 sm:p-8 md:p-12 lg:p-14 rounded-none shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] md:shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] border-4 border-slate-900 w-[calc(100%-2rem)] max-w-2xl mx-4 md:mx-auto flex flex-col gap-5 md:gap-8">
        {/* Profile Row */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 md:w-20 md:h-20 rounded-none overflow-hidden border-4 border-slate-900 shrink-0">
            <img
              src={profileImg}
              alt={personalInfo.name}
              width={200}
              height={274}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-black text-base sm:text-2xl md:text-3xl text-slate-900 leading-tight uppercase break-words">
              {personalInfo.name}
            </h3>
            <p className="inline-block font-mono text-xs sm:text-sm font-bold bg-slate-900 text-[#f97316] px-2 py-0.5 uppercase mt-1.5 md:mt-2">
              Data Enthusiast
            </p>
          </div>
        </div>

        <div className="h-[3px] md:h-[4px] w-full bg-slate-900"></div>

        <p className="text-slate-800 font-sans font-medium leading-relaxed text-sm md:text-base">
          {personalInfo.bio}
        </p>

        <div className="flex flex-wrap gap-2">
          {['Python', 'React', 'SQL', 'Machine Learning'].map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 md:px-4 md:py-2 bg-slate-900 text-[#f4efe6] rounded-none text-[11px] md:text-xs font-mono font-bold uppercase shadow-[2px_2px_0px_0px_#4ade80]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
