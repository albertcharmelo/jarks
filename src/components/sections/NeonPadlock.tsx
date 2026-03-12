import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const securityPoints = [
  {
    num: '01',
    title: 'Multi-Layer Encryption',
    desc: 'Every communication between your devices and JARKS systems uses AES-256 encryption — the same standard used by financial institutions worldwide.',
    icon: 'lock',
  },
  {
    num: '02',
    title: 'Biometric Authentication',
    desc: 'Fingerprint, facial recognition, and PIN-based access ensure only authorized personnel can control your security infrastructure.',
    icon: 'scan',
  },
  {
    num: '03',
    title: 'Real-Time Monitoring',
    desc: 'Our central station monitors every sensor, camera, and access point 24/7 with automated alert escalation and human verification.',
    icon: 'eye',
  },
  {
    num: '04',
    title: 'Tamper Detection',
    desc: 'Physical interference triggers instant alerts. Battery backup ensures protection continues even during power failures.',
    icon: 'alert',
  },
];

export default function NeonPadlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Padlock part refs
  const bodyRef = useRef<SVGRectElement>(null);
  const bodyInnerRef = useRef<SVGRectElement>(null);
  const shackleRef = useRef<SVGPathElement>(null);
  const keyholeOuterRef = useRef<SVGCircleElement>(null);
  const keyholeSlotRef = useRef<SVGRectElement>(null);
  const circuitRefs = useRef<(SVGElement | null)[]>([]);
  const scanLineRef = useRef<SVGRectElement>(null);
  const shieldRef = useRef<SVGGElement>(null);
  const statusRef = useRef<SVGTextElement>(null);
  const statusDotRef = useRef<SVGCircleElement>(null);
  const glowRingRef = useRef<SVGCircleElement>(null);
  const dataLinesRef = useRef<SVGGElement>(null);
  const particlesRef = useRef<SVGGElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 1023px)');
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsMobile(mql.matches);
    setReducedMotion(motionMql.matches);
    const h1 = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const h2 = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener('change', h1);
    motionMql.addEventListener('change', h2);
    return () => {
      mql.removeEventListener('change', h1);
      motionMql.removeEventListener('change', h2);
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // Initial states
      gsap.set(bodyRef.current, { opacity: 0, scale: 0.9, transformOrigin: 'center center' });
      gsap.set(bodyInnerRef.current, { opacity: 0 });
      gsap.set(shackleRef.current, { opacity: 0, y: 10 });
      gsap.set(keyholeOuterRef.current, { opacity: 0, scale: 0, transformOrigin: 'center center' });
      gsap.set(keyholeSlotRef.current, { opacity: 0, scale: 0, transformOrigin: 'center top' });
      gsap.set(glowRingRef.current, { opacity: 0, scale: 0.5, transformOrigin: 'center center' });
      gsap.set(shieldRef.current, { opacity: 0, scale: 0, transformOrigin: 'center center' });
      gsap.set(dataLinesRef.current, { opacity: 0 });
      gsap.set(particlesRef.current, { opacity: 0 });

      // Circuit lines
      circuitRefs.current.forEach((el) => {
        if (!el) return;
        const path = el as SVGPathElement;
        if (path.getTotalLength) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        }
      });

      // Scan line
      gsap.set(scanLineRef.current, { opacity: 0 });

      // Right text
      if (labelRef.current) gsap.set(labelRef.current, { opacity: 0, y: 15 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 0, y: 20 });
      const steps = textColRef.current?.querySelectorAll('.padlock-step');
      if (steps) gsap.set(steps, { opacity: 0, y: 30 });

      // Master timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      });

      // 1. Padlock body appears
      tl.to(bodyRef.current, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.4)' });
      tl.to(bodyInnerRef.current, { opacity: 1, duration: 0.3 }, '-=0.3');

      // 2. Shackle draws in
      tl.to(shackleRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');

      // 3. Keyhole appears
      tl.to(keyholeOuterRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, '-=0.2');
      tl.to(keyholeSlotRef.current, { opacity: 1, scale: 1, duration: 0.3 }, '-=0.1');

      // 4. Circuit lines draw on
      circuitRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, `-=${0.35}`);
      });

      // 5. Glow ring pulses
      tl.to(glowRingRef.current, {
        opacity: 0.5,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
      }, '-=0.2');
      tl.to(glowRingRef.current, {
        opacity: 0.15,
        scale: 1.3,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 6. Scan line sweeps
      tl.to(scanLineRef.current, { opacity: 0.5, duration: 0.1 }, '-=0.5');
      tl.fromTo(
        scanLineRef.current,
        { y: -50 },
        { y: 250, duration: 0.5, ease: 'power1.inOut' },
        '-=0.5',
      );
      tl.to(scanLineRef.current, { opacity: 0, duration: 0.2 });

      // 7. DATA lines appear
      tl.to(dataLinesRef.current, { opacity: 1, duration: 0.4 }, '-=0.2');

      // 9. UNLOCK — shackle rises and rotates
      tl.to(shackleRef.current, {
        y: -25,
        rotation: 15,
        transformOrigin: 'right bottom',
        duration: 0.8,
        ease: 'power2.inOut',
      }, '-=0.1');

      // Keyhole glows intensely
      tl.to(keyholeOuterRef.current, {
        fill: 'rgba(230, 23, 15, 0.3)',
        duration: 0.3,
      }, '-=0.6');

      // 10. Particles burst outward
      tl.to(particlesRef.current, { opacity: 1, duration: 0.1 }, '-=0.4');
      // Animate individual particles
      const particles = particlesRef.current?.children;
      if (particles) {
        Array.from(particles).forEach((p, i) => {
          const angle = (i / particles.length) * Math.PI * 2;
          const dist = 40 + Math.random() * 30;
          tl.fromTo(
            p,
            { x: 0, y: 0, opacity: 1 },
            {
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
              duration: 0.8,
              ease: 'power2.out',
            },
            '-=0.8',
          );
        });
      }

      // 11. Shield + SECURED appears
      tl.to(shieldRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(1.7)',
      }, '-=0.3');

      // 12. Right column text fades in
      if (labelRef.current) {
        tl.to(labelRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '-=0.3');
      }
      if (headlineRef.current) {
        tl.to(headlineRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');
      }
      if (steps && steps.length) {
        tl.to(steps, { opacity: 1, y: 0, stagger: 0.12, duration: 0.5, ease: 'power3.out' }, '-=0.3');
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const fin = reducedMotion ? { opacity: 1, transform: 'none' } : undefined;

  return (
    <section
      ref={sectionRef}
      style={{
        paddingTop: 'var(--space-section)',
        paddingBottom: 'var(--space-section)',
        position: 'relative',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Scan line background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.015) 1px, rgba(255,255,255,0.015) 2px)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          paddingLeft: 'clamp(16px, 4vw, 80px)',
          paddingRight: 'clamp(16px, 4vw, 80px)',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 80px 1fr',
          alignItems: 'center',
          gap: isMobile ? 48 : 0,
        }}
      >
        {/* LEFT — Neon Padlock SVG */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 400 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', maxWidth: 400, height: 'auto' }}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="padlock-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="b3" />
                <feMerge>
                  <feMergeNode in="b3" />
                  <feMergeNode in="b2" />
                  <feMergeNode in="b1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* ---- SHACKLE (U-shape) ---- */}
            <path
              ref={shackleRef}
              d="M140 210 V130 C140 80 160 50 200 50 C240 50 260 80 260 130 V210"
              stroke="#E6170F"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
              filter="url(#padlock-glow)"
              style={fin}
            />
            {/* Inner shackle edge */}
            <path
              d="M155 210 V135 C155 95 170 70 200 70 C230 70 245 95 245 135 V210"
              stroke="rgba(230,23,15,0.15)"
              strokeWidth="1"
              fill="none"
              style={{ opacity: reducedMotion ? 1 : undefined }}
            />

            {/* ---- BODY ---- */}
            <rect
              ref={bodyRef}
              x="110"
              y="200"
              width="180"
              height="200"
              rx="16"
              stroke="#E6170F"
              strokeWidth="3"
              fill="rgba(230,23,15,0.04)"
              filter="url(#padlock-glow)"
              style={fin}
            />
            {/* Inner body frame */}
            <rect
              ref={bodyInnerRef}
              x="125"
              y="215"
              width="150"
              height="170"
              rx="8"
              stroke="#E6170F"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
              style={fin}
            />

            {/* ---- CIRCUIT LINES on body ---- */}
            <g filter="url(#soft-glow)">
              <path
                ref={(el) => { circuitRefs.current[0] = el; }}
                d="M125 250 H165 V270 H185"
                stroke="#E6170F"
                strokeWidth="1"
                fill="none"
                opacity="0"
              />
              <path
                ref={(el) => { circuitRefs.current[1] = el; }}
                d="M275 280 H245 V310 H215"
                stroke="#E6170F"
                strokeWidth="1"
                fill="none"
                opacity="0"
              />
              <path
                ref={(el) => { circuitRefs.current[2] = el; }}
                d="M125 350 H155 V330 H175"
                stroke="#E6170F"
                strokeWidth="1"
                fill="none"
                opacity="0"
              />
              <path
                ref={(el) => { circuitRefs.current[3] = el; }}
                d="M275 360 H255 V340 H225"
                stroke="#E6170F"
                strokeWidth="1"
                fill="none"
                opacity="0"
              />
            </g>

            {/* Circuit node dots */}
            <g fill="#E6170F" opacity={reducedMotion ? 0.6 : 0}>
              <circle cx="185" cy="270" r="2.5" className="circuit-dot" />
              <circle cx="215" cy="310" r="2.5" className="circuit-dot" />
              <circle cx="175" cy="330" r="2.5" className="circuit-dot" />
              <circle cx="225" cy="340" r="2.5" className="circuit-dot" />
            </g>

            {/* ---- KEYHOLE ---- */}
            <circle
              ref={keyholeOuterRef}
              cx="200"
              cy="300"
              r="22"
              stroke="#E6170F"
              strokeWidth="2.5"
              fill="none"
              filter="url(#padlock-glow)"
              style={fin}
            />
            <rect
              ref={keyholeSlotRef}
              x="195"
              y="310"
              width="10"
              height="28"
              rx="3"
              fill="#E6170F"
              opacity="0.7"
              filter="url(#soft-glow)"
              style={fin}
            />

            {/* Glow ring around keyhole */}
            <circle
              ref={glowRingRef}
              cx="200"
              cy="300"
              r="35"
              stroke="#E6170F"
              strokeWidth="1"
              fill="none"
              opacity="0"
            />

            {/* ---- SCAN LINE ---- */}
            <rect
              ref={scanLineRef}
              x="115"
              y="200"
              width="170"
              height="2"
              fill="#E6170F"
              opacity="0"
            />

            {/* ---- DATA READOUT LINES ---- */}
            <g ref={dataLinesRef} opacity="0">
              <text x="130" y="240" fill="#E6170F" opacity="0.4"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', letterSpacing: '0.1em' }}>
                AES-256
              </text>
              <text x="230" y="395" fill="#E6170F" opacity="0.4"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', letterSpacing: '0.1em' }}>
                ENCRYPTED
              </text>
            </g>

            {/* ---- PARTICLES (burst on unlock) ---- */}
            <g ref={particlesRef} opacity="0">
              {Array.from({ length: 12 }).map((_, i) => (
                <circle
                  key={`p-${i}`}
                  cx="200"
                  cy="300"
                  r={1.5 + Math.random() * 1.5}
                  fill="#E6170F"
                  opacity="0.8"
                />
              ))}
            </g>

            {/* ---- SHIELD + SECURED (appears after unlock) ---- */}
            <g ref={shieldRef} opacity="0" filter="url(#padlock-glow)">
              <path
                d="M200 430 L182 438 V450 C182 459 189 465 200 468 C211 465 218 459 218 450 V438 Z"
                stroke="#25D366"
                strokeWidth="2"
                fill="rgba(37,211,102,0.08)"
              />
              <polyline
                points="192,449 197,454 208,443"
                stroke="#25D366"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="200"
                y="488"
                textAnchor="middle"
                fill="#25D366"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 500, letterSpacing: '0.15em' }}
              >
                SECURED
              </text>
            </g>

            {/* Decorative corner marks */}
            <g stroke="rgba(230,23,15,0.12)" strokeWidth="1">
              <polyline points="20,20 20,45" fill="none" />
              <polyline points="20,20 45,20" fill="none" />
              <polyline points="380,20 355,20" fill="none" />
              <polyline points="380,20 380,45" fill="none" />
              <polyline points="20,480 20,455" fill="none" />
              <polyline points="20,480 45,480" fill="none" />
              <polyline points="380,480 355,480" fill="none" />
              <polyline points="380,480 380,455" fill="none" />
            </g>
          </svg>
        </div>

        {/* Spacer */}
        {!isMobile && <div />}

        {/* RIGHT — Security info */}
        <div ref={textColRef}>
          <span
            ref={labelRef}
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase' as const,
              color: 'var(--color-red)',
              marginBottom: 20,
              ...(reducedMotion ? { opacity: 1 } : {}),
            }}
          >
            // SECURITY ARCHITECTURE
          </span>

          <h2
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--color-bone)',
              marginBottom: 48,
              ...(reducedMotion ? { opacity: 1 } : {}),
            }}
          >
            Protection Beyond
            <br />
            the Lock.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {securityPoints.map((point, i) => (
              <div
                key={point.num}
                className="padlock-step"
                style={{
                  paddingTop: 20,
                  paddingBottom: 20,
                  borderBottom:
                    i < securityPoints.length - 1
                      ? '1px solid rgba(255,255,255,0.08)'
                      : 'none',
                  display: 'grid',
                  gridTemplateColumns: '36px 1fr',
                  gap: 16,
                  alignItems: 'start',
                  ...(reducedMotion ? { opacity: 1 } : {}),
                }}
              >
                {/* Number */}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--color-red)',
                    letterSpacing: '0.05em',
                    paddingTop: 2,
                  }}
                >
                  {point.num}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      color: 'var(--color-bone)',
                      lineHeight: 1.3,
                      marginBottom: 6,
                    }}
                  >
                    {point.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-silver)',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
