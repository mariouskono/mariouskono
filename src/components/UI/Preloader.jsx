import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    let isCancelled = false;
    const state = { progress: 0 };

    const barTween = gsap.to(state, {
      progress: 90,
      duration: 0.35,
      ease: 'power2.out',
      onUpdate: () => {
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${state.progress / 100})`;
        }
        if (percentRef.current) {
          percentRef.current.textContent = `${Math.round(state.progress)}%`;
        }
      },
    });

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const maxWait = new Promise((resolve) => setTimeout(resolve, 400));

    let exitTimeline;

    Promise.race([fontsReady, maxWait]).then(() => {
      if (isCancelled) return;
      barTween.kill();

      exitTimeline = gsap.timeline({
        onComplete: () => {
          if (!isCancelled) onComplete?.();
        },
      });

      exitTimeline
        .to(state, {
          progress: 100,
          duration: 0.15,
          ease: 'power2.out',
          onUpdate: () => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${state.progress / 100})`;
            }
            if (percentRef.current) {
              percentRef.current.textContent = `${Math.round(state.progress)}%`;
            }
          },
        })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power4.inOut',
        });
    });

    return () => {
      isCancelled = true;
      barTween.kill();
      exitTimeline?.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#f4efe6] flex flex-col justify-center items-center overflow-hidden border-b-8 border-slate-900"
    >
      <div className="absolute inset-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_#000_1px,_transparent_1px)] [background-size:20px_20px]"></div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <span className="text-5xl md:text-8xl font-display font-black text-slate-900 tracking-tighter uppercase mb-4 block">
          MARR<span className="text-[#f97316]">.</span>
        </span>

        {/* Loading Bar — GPU-composited scaleX */}
        <div className="w-56 max-w-[85vw] h-4 border-4 border-slate-900 bg-white relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
          <div
            ref={barRef}
            className="absolute inset-0 bg-[#4ade80] origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          ></div>
        </div>

        <p ref={percentRef} className="font-mono text-slate-900 font-bold mt-4 text-xl">
          0%
        </p>
      </div>
    </div>
  );
};

export default Preloader;
