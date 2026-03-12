import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
}

/**
 * Hook for scroll-triggered GSAP animations.
 *
 * Usage:
 *   const ref = useScrollAnimation<HTMLDivElement>({
 *     from: { opacity: 0, y: 80 },
 *     to: { opacity: 1, y: 0, duration: 1 },
 *   });
 *
 *   return <div ref={ref}>Animates on scroll</div>
 */
export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {},
) {
  const ref = useRef<T>(null);

  const {
    from = { opacity: 0, y: 60 },
    to = { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
    start = 'top 80%',
    end = 'bottom 20%',
    scrub = false,
    pin = false,
    markers = false,
  } = options;

  useGSAP(() => {
    if (!ref.current) return;

    gsap.fromTo(ref.current, from, {
      ...to,
      scrollTrigger: {
        trigger: ref.current,
        start,
        end,
        scrub,
        pin,
        markers,
      },
    });
  }, { scope: ref });

  return ref;
}
