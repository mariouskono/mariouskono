import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../../data/content';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactFooter = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from('.contact-reveal', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 90%',
        once: true,
      },
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  return (
    <footer
      id="contact"
      ref={containerRef}
      className="relative z-0 w-full h-auto py-16 md:py-20 bg-cream-50 text-slate-900 flex flex-col overflow-x-clip"
    >
      {/* Background dot pattern */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden opacity-5 pointer-events-none" aria-hidden="true">
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,_#000_1px,_transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full flex-grow flex flex-col justify-center items-center">
        <div className="w-full px-4 md:px-6 flex flex-col justify-center items-center gap-5 md:gap-6">
          {/* Heading — bounded fluid scale + crisp dark outline on green Work */}
          <div className="contact-reveal w-full text-center group flex justify-center py-2">
            <h2
              className="font-display font-black text-slate-900 tracking-tighter flex flex-col items-center uppercase leading-[1.05]"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 6.5rem)' }}
            >
              <span className="block hover:-translate-y-4 transition-transform duration-500">Let&apos;s</span>
              <span
                className="block text-[#4ade80] hover:scale-105 transition-transform duration-500"
                style={{
                  textShadow: '4px 4px 0px #111827',
                  WebkitTextStroke: '2px #111827',
                }}
              >
                Work
              </span>
              <span className="block hover:translate-y-4 transition-transform duration-500">Together</span>
            </h2>
          </div>

          <p className="contact-reveal text-sm md:text-xl text-slate-700 max-w-2xl text-center font-sans font-bold uppercase px-2">
            Ready to bring your ideas to life? I&apos;m currently open for new opportunities and freelance projects. Let&apos;s create something extraordinary.
          </p>

          {/* CTA Email Button */}
          <div className="contact-reveal mb-4 md:mb-6 w-full flex justify-center px-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-6 py-4 md:px-10 md:py-5 min-h-[52px] bg-[#38bdf8] text-slate-900 border-4 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] rounded-none font-mono text-base md:text-xl font-black uppercase transition-all duration-500 hover:scale-105 hover-target w-full max-w-xs md:w-auto"
            >
              <div className="absolute inset-0 bg-[#e8e2d7] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo"></div>

              <span className="relative z-10 flex items-center gap-2 md:gap-3">
                <span className="block relative overflow-hidden h-6 md:h-7">
                  <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                    Say Hello
                  </span>
                  <span className="absolute top-0 left-0 block transition-transform duration-500 ease-expo translate-y-full group-hover:translate-y-0 text-slate-900">
                    Say Hello
                  </span>
                </span>
                <div className="relative overflow-hidden w-5 h-5 md:w-6 md:h-6" aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={3} className="absolute inset-0 transition-transform duration-500 ease-expo group-hover:translate-x-full" />
                  <ArrowRight size={20} strokeWidth={3} className="absolute inset-0 -translate-x-full transition-transform duration-500 ease-expo group-hover:translate-x-0 text-slate-900" />
                </div>
              </span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="contact-reveal flex flex-wrap justify-center gap-4 md:gap-6 w-full pb-8 md:pb-6">
            {personalInfo.socials.map((social) => {
              const IconComponent = social.icon;
              return (
                <div key={social.name} className="relative group/social flex flex-col items-center">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} Profile`}
                    className="relative flex items-center justify-center bg-[#e8e2d7] border-4 border-slate-900 text-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover-target overflow-hidden w-[52px] h-[52px]"
                  >
                    <div className="absolute inset-0 bg-slate-900 translate-y-full group-hover/social:translate-y-0 transition-transform duration-500 ease-expo"></div>

                    <div className="relative z-10 w-5 h-5 md:w-6 md:h-6 overflow-hidden" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={2.5} className="absolute inset-0 transition-transform duration-500 ease-expo group-hover/social:-translate-y-full" />
                      <IconComponent size={20} strokeWidth={2.5} className="absolute inset-0 translate-y-full transition-transform duration-500 ease-expo group-hover/social:translate-y-0 text-[#f4efe6]" />
                    </div>
                  </a>

                  {/* Desktop tooltip */}
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/social:opacity-100 group-hover/social:-translate-y-2 transition-all duration-300 ease-out font-mono text-xs font-bold uppercase whitespace-nowrap bg-slate-900 text-[#f4efe6] px-3 py-1 pointer-events-none z-20"
                  >
                    {social.name}
                  </span>
                  {/* Mobile label — readable >= 12px */}
                  <span
                    aria-hidden="true"
                    className="md:hidden mt-1.5 font-mono text-xs font-bold uppercase text-slate-800 whitespace-nowrap"
                  >
                    {social.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
