import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Sync GSAP ScrollTrigger with Lenis
if (typeof window !== 'undefined') {
  const checkLenis = () => {
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      requestAnimationFrame(checkLenis);
    }
  };
  checkLenis();
}

export { gsap, ScrollTrigger };
