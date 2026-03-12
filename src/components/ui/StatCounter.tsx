import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface StatCounterProps {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description?: string;
}

export default function StatCounter({
  value,
  suffix,
  prefix,
  label,
  description,
}: StatCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Detect reduced motion preference
  useEffect(() => {
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionMql.matches);

    if (motionMql.matches) {
      setDisplayValue(value);
    }

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setDisplayValue(value);
      }
    };

    motionMql.addEventListener('change', handleChange);
    return () => motionMql.removeEventListener('change', handleChange);
  }, [value]);

  // GSAP count-up animation triggered by ScrollTrigger
  useGSAP(
    () => {
      if (reducedMotion || hasAnimated) return;

      const el = containerRef.current;
      if (!el) return;

      const proxy = { val: 0 };

      gsap.to(proxy, {
        val: value,
        duration: 1.8,
        ease: 'power2.out',
        snap: { val: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(Math.round(proxy.val));
        },
        onComplete: () => {
          setDisplayValue(value);
          setHasAnimated(true);
        },
      });
    },
    { scope: containerRef, dependencies: [value, reducedMotion, hasAnimated] },
  );

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* Number display */}
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(2.5rem, 4vw, 4rem)',
          fontWeight: 500,
          lineHeight: 1,
          color: '#E6170F',
          letterSpacing: '-0.02em',
        }}
      >
        {prefix ?? ''}
        {displayValue}
        {suffix}
      </span>

      {/* Label */}
      <span
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          fontWeight: 600,
          lineHeight: 1.3,
          color: '#F9F8F6',
        }}
      >
        {label}
      </span>

      {/* Description */}
      {description && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9375rem',
            fontWeight: 400,
            lineHeight: 1.6,
            color: '#C8C8C8',
            margin: 0,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
