import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Marquee = ({ text1, text2, className = "" }) => {
  const containerRef = useRef(null);
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);

  useGSAP(() => {
    // Infinite loop animation for Track 1 (Right to Left: 0% -> -50%)
    gsap.to(track1Ref.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1,
    });

    // Infinite loop animation for Track 2 (Left to Right: -50% -> 0%, no blank gap)
    gsap.fromTo(
      track2Ref.current,
      { xPercent: -50 },
      {
        xPercent: 0,
        ease: "none",
        duration: 25,
        repeat: -1,
      }
    );

    const setSkew1 = gsap.quickTo(track1Ref.current, "skewX", {
      duration: 0.25,
      ease: "power3.out",
    });
    const setSkew2 = gsap.quickTo(track2Ref.current, "skewX", {
      duration: 0.25,
      ease: "power3.out",
    });

    let scrollTimeout;
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const skew = gsap.utils.clamp(-5, 5, self.getVelocity() / 100);
        setSkew1(skew);
        setSkew2(skew);

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          setSkew1(0);
          setSkew2(0);
        }, 100);
      },
    });

    return () => {
      clearTimeout(scrollTimeout);
    };
  }, { scope: containerRef });

  const renderTrack = (text) => (
    <div className="flex whitespace-nowrap min-w-max pr-8 gap-8">
      {[...Array(4)].map((_, i) => (
        <span key={i} className="block">{text}</span>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative py-12 md:py-24 overflow-hidden flex flex-col gap-2 md:gap-4 ${className}`}
    >
      {/* Track 1 */}
      <div
        ref={track1Ref}
        className="flex w-max font-display font-black text-[10vw] leading-[0.8] tracking-tighter text-inherit uppercase"
      >
        {renderTrack(text1)}
      </div>

      {/* Track 2 */}
      <div
        ref={track2Ref}
        className="flex w-max font-display font-black text-[10vw] leading-[0.8] tracking-tighter text-inherit opacity-[0.05] uppercase"
      >
        {renderTrack(text2)}
      </div>
    </div>
  );
};

export default Marquee;
