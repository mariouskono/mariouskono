import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updatePointerCapability = () => setIsFinePointer(mediaQuery.matches);

    updatePointerCapability();
    mediaQuery.addEventListener('change', updatePointerCapability);
    return () => mediaQuery.removeEventListener('change', updatePointerCapability);
  }, []);

  useEffect(() => {
    if (!isFinePointer || !dotRef.current || !ringRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    let hasMoved = false;
    let isHovering = false;

    gsap.set([dot, ring], { opacity: 0, xPercent: -50, yPercent: -50 });

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to(dot, { opacity: 1, duration: 0.2, overwrite: 'auto' });
        gsap.to(ring, { opacity: isHovering ? 0 : 1, duration: 0.2, overwrite: 'auto' });
      }
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const nextHover = Boolean(
        target?.closest?.('a, button, .hover-target')
      );

      if (nextHover === isHovering) return;
      isHovering = nextHover;

      gsap.to(dot, {
        scale: isHovering ? 2.5 : 1,
        borderRadius: isHovering ? '0%' : '50%',
        duration: 0.25,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      gsap.to(ring, {
        scale: isHovering ? 1.5 : 1,
        opacity: hasMoved ? (isHovering ? 0 : 1) : 0,
        borderRadius: isHovering ? '0%' : '50%',
        duration: 0.25,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: 'auto' });
    };

    const handleMouseEnter = () => {
      if (!hasMoved) return;
      gsap.to(dot, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      gsap.to(ring, { opacity: isHovering ? 0 : 1, duration: 0.2, overwrite: 'auto' });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      gsap.killTweensOf([dot, ring]);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-[#f97316] pointer-events-none z-[100] hidden md:block mix-blend-difference opacity-0 will-change-transform"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-slate-900 pointer-events-none z-[99] hidden md:block opacity-0 will-change-transform"
      />
    </>
  );
};

export default CustomCursor;
