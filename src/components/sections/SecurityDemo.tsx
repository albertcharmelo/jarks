import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Tap to Command',
    desc: 'Open gates, arm alarms, or adjust lighting from your mobile device — anywhere, anytime.',
  },
  {
    num: '02',
    title: 'Secure Signal',
    desc: 'Encrypted communication relays your command to the on-site control unit in milliseconds.',
  },
  {
    num: '03',
    title: 'Instant Response',
    desc: 'Gates slide, locks disengage, cameras pan — with real-time status confirmation back to your device.',
  },
];

export default function SecurityDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const phoneRef = useRef<SVGGElement>(null);
  const tapRipple1 = useRef<SVGCircleElement>(null);
  const tapRipple2 = useRef<SVGCircleElement>(null);
  const tapRipple3 = useRef<SVGCircleElement>(null);
  const screenBtnRef = useRef<SVGRectElement>(null);
  const statusDotRef = useRef<SVGCircleElement>(null);
  const signalWave1 = useRef<SVGPathElement>(null);
  const signalWave2 = useRef<SVGPathElement>(null);
  const signalWave3 = useRef<SVGPathElement>(null);
  const connectionRef = useRef<SVGLineElement>(null);
  const gateLeftRef = useRef<SVGGElement>(null);
  const gateRightRef = useRef<SVGGElement>(null);
  const statusGroupRef = useRef<SVGGElement>(null);
  const phoneScreenTextRef = useRef<SVGTextElement>(null);
  const grantedTextRef = useRef<SVGTextElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);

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
      if (reducedMotion || !sectionRef.current || !svgRef.current) return;

      // Set initial states
      gsap.set(phoneRef.current, { opacity: 0, y: 30, scale: 0.92 });
      gsap.set([tapRipple1.current, tapRipple2.current, tapRipple3.current], {
        scale: 0,
        opacity: 0,
        transformOrigin: 'center center',
      });
      gsap.set(screenBtnRef.current, { opacity: 0.25 });
      gsap.set(statusDotRef.current, { fill: '#3A3A40' });
      gsap.set([signalWave1.current, signalWave2.current, signalWave3.current], {
        opacity: 0,
        scale: 0.5,
        transformOrigin: 'left center',
      });

      // Connection line dash
      const connLine = connectionRef.current;
      if (connLine) {
        const len = 200;
        gsap.set(connLine, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }

      // Gate panels closed
      gsap.set(gateLeftRef.current, { x: 0 });
      gsap.set(gateRightRef.current, { x: 0 });

      // Status + granted text hidden
      gsap.set(statusGroupRef.current, { opacity: 0, scale: 0, transformOrigin: 'center center' });
      gsap.set(grantedTextRef.current, { opacity: 0 });

      // Phone screen text
      gsap.set(phoneScreenTextRef.current, { opacity: 0.6 });

      // Right column text items
      const textItems = textColRef.current?.querySelectorAll('.demo-step');
      if (textItems) gsap.set(textItems, { opacity: 0, y: 30 });
      const textLabel = textColRef.current?.querySelector('.demo-label');
      if (textLabel) gsap.set(textLabel, { opacity: 0, y: 15 });
      const textHeadline = textColRef.current?.querySelector('.demo-headline');
      if (textHeadline) gsap.set(textHeadline, { opacity: 0, y: 20 });

      // Master timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          toggleActions: 'play none none none',
        },
      });

      // 1. Phone appears
      tl.to(phoneRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: 'power3.out',
      });

      // 2. Screen button glows
      tl.to(screenBtnRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, '-=0.2');

      // Phone screen text pulses
      tl.to(phoneScreenTextRef.current, {
        opacity: 1,
        duration: 0.2,
      }, '-=0.1');

      // 3. Tap ripples
      tl.to(tapRipple1.current, {
        scale: 1,
        opacity: 0.6,
        duration: 0.35,
        ease: 'power2.out',
      }, '-=0.05');
      tl.to(tapRipple1.current, {
        opacity: 0,
        scale: 1.4,
        duration: 0.3,
        ease: 'power1.in',
      });

      tl.to(tapRipple2.current, {
        scale: 1,
        opacity: 0.4,
        duration: 0.35,
        ease: 'power2.out',
      }, '-=0.45');
      tl.to(tapRipple2.current, {
        opacity: 0,
        scale: 1.4,
        duration: 0.3,
        ease: 'power1.in',
      });

      tl.to(tapRipple3.current, {
        scale: 1,
        opacity: 0.25,
        duration: 0.35,
        ease: 'power2.out',
      }, '-=0.45');
      tl.to(tapRipple3.current, {
        opacity: 0,
        scale: 1.4,
        duration: 0.3,
        ease: 'power1.in',
      });

      // 4. Status dot turns red
      tl.to(statusDotRef.current, {
        fill: '#E6170F',
        duration: 0.2,
        ease: 'none',
      }, '-=0.3');

      // 5. Signal waves
      tl.to(signalWave1.current, {
        opacity: 0.7,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, '-=0.15');
      tl.to(signalWave1.current, { opacity: 0, duration: 0.3 }, '+=0.1');

      tl.to(signalWave2.current, {
        opacity: 0.5,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, '-=0.5');
      tl.to(signalWave2.current, { opacity: 0, duration: 0.3 }, '+=0.1');

      tl.to(signalWave3.current, {
        opacity: 0.35,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      }, '-=0.5');
      tl.to(signalWave3.current, { opacity: 0, duration: 0.3 }, '+=0.1');

      // 6. Connection line draws
      tl.to(connLine, {
        strokeDashoffset: 0,
        duration: 0.5,
        ease: 'power2.inOut',
      }, '-=0.8');

      // 7. Gate opens
      tl.to(gateLeftRef.current, {
        x: -75,
        duration: 0.9,
        ease: 'power2.inOut',
      }, '-=0.1');
      tl.to(gateRightRef.current, {
        x: 75,
        duration: 0.9,
        ease: 'power2.inOut',
      }, '<');

      // 8. Status icon + "ACCESS GRANTED"
      tl.to(statusGroupRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(1.7)',
      }, '-=0.3');
      tl.to(grantedTextRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      }, '-=0.2');

      // 9. Right column text fades in
      if (textLabel) {
        tl.to(textLabel, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '-=0.3');
      }
      if (textHeadline) {
        tl.to(textHeadline, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');
      }
      if (textItems && textItems.length > 0) {
        tl.to(textItems, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: 'power3.out',
        }, '-=0.3');
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  // Reduced motion: show final states
  const finalStyle = reducedMotion
    ? { opacity: 1, transform: 'none' }
    : undefined;

  return (
    <section
      ref={sectionRef}
      style={{
        paddingTop: 'var(--space-section)',
        paddingBottom: 'var(--space-section)',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--color-carbon)',
      }}
    >
      {/* Subtle scan line */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(230,23,15,0.04) 0%, transparent 60%)',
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
          gridTemplateColumns: isMobile ? '1fr' : '1fr 60px 1fr',
          alignItems: 'center',
          gap: isMobile ? 48 : 0,
        }}
      >
        {/* LEFT — Animated SVG Scene */}
        <div style={{ position: 'relative' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 620 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: isMobile ? 380 : 500,
              display: 'block',
            }}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* ---- PHONE ---- */}
            <g ref={phoneRef} style={finalStyle}>
              {/* Phone body */}
              <rect
                x="30"
                y="110"
                width="130"
                height="240"
                rx="18"
                stroke="#3A3A40"
                strokeWidth="2.5"
                fill="rgba(26,26,30,0.9)"
              />
              {/* Screen */}
              <rect
                x="42"
                y="132"
                width="106"
                height="196"
                rx="4"
                fill="#111113"
              />
              {/* Notch */}
              <rect
                x="75"
                y="118"
                width="40"
                height="6"
                rx="3"
                fill="#1A1A1E"
              />
              {/* Home indicator */}
              <rect
                x="75"
                y="340"
                width="40"
                height="4"
                rx="2"
                fill="#2A2A2E"
              />

              {/* Screen content — app UI */}
              {/* Shield icon small */}
              <path
                d="M95 155 L82 161 V170 C82 177 87 182 95 185 C103 182 108 177 108 170 V161 Z"
                stroke="#E6170F"
                strokeWidth="1.2"
                fill="none"
                opacity="0.5"
              />
              {/* App title */}
              <text
                x="95"
                y="200"
                textAnchor="middle"
                fill="rgba(255,255,255,0.4)"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', letterSpacing: '0.1em' }}
              >
                JARKS CONTROL
              </text>

              {/* Status dot */}
              <circle
                ref={statusDotRef}
                cx="60"
                cy="220"
                r="4"
                fill="#3A3A40"
              />
              <text
                x="70"
                y="223"
                fill="rgba(255,255,255,0.35)"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '7px' }}
              >
                SYSTEM ONLINE
              </text>

              {/* Open Gate button */}
              <rect
                ref={screenBtnRef}
                x="55"
                y="248"
                width="80"
                height="34"
                rx="8"
                fill="#E6170F"
                opacity="0.25"
              />
              <text
                ref={phoneScreenTextRef}
                x="95"
                y="270"
                textAnchor="middle"
                fill="#F9F8F6"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', fontWeight: 600 }}
                opacity="0.6"
              >
                OPEN GATE
              </text>

              {/* Bottom nav bar */}
              <line x1="60" y1="310" x2="80" y2="310" stroke="#2A2A2E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="88" y1="310" x2="102" y2="310" stroke="#E6170F" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              <line x1="110" y1="310" x2="130" y2="310" stroke="#2A2A2E" strokeWidth="1.5" strokeLinecap="round" />

              {/* Tap ripple circles */}
              <circle ref={tapRipple1} cx="95" cy="265" r="18" stroke="#E6170F" strokeWidth="1.5" fill="none" opacity="0" />
              <circle ref={tapRipple2} cx="95" cy="265" r="30" stroke="#E6170F" strokeWidth="1" fill="none" opacity="0" />
              <circle ref={tapRipple3} cx="95" cy="265" r="44" stroke="#E6170F" strokeWidth="0.5" fill="none" opacity="0" />
            </g>

            {/* ---- SIGNAL WAVES ---- */}
            <path
              ref={signalWave1}
              d="M170 240 Q190 225 190 255 Q190 285 170 270"
              stroke="#E6170F"
              strokeWidth="2"
              fill="none"
              opacity="0"
              strokeLinecap="round"
            />
            <path
              ref={signalWave2}
              d="M185 230 Q210 210 210 260 Q210 310 185 290"
              stroke="#E6170F"
              strokeWidth="1.5"
              fill="none"
              opacity="0"
              strokeLinecap="round"
            />
            <path
              ref={signalWave3}
              d="M200 220 Q230 195 230 260 Q230 325 200 300"
              stroke="#E6170F"
              strokeWidth="1"
              fill="none"
              opacity="0"
              strokeLinecap="round"
            />

            {/* ---- CONNECTION LINE ---- */}
            <line
              ref={connectionRef}
              x1="200"
              y1="258"
              x2="370"
              y2="258"
              stroke="#E6170F"
              strokeWidth="1.5"
              strokeDasharray="8 4"
              opacity="0.6"
            />

            {/* Signal label */}
            <text
              x="285"
              y="248"
              textAnchor="middle"
              fill="rgba(230,23,15,0.35)"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '7px', letterSpacing: '0.12em' }}
            >
              ENCRYPTED SIGNAL
            </text>

            {/* ---- GATE STRUCTURE ---- */}
            {/* Ground line */}
            <line x1="360" y1="380" x2="600" y2="380" stroke="#2A2A2E" strokeWidth="1" />

            {/* Left pillar */}
            <rect x="370" y="140" width="18" height="240" rx="2" fill="#1A1A1E" stroke="#3A3A40" strokeWidth="1.5" />
            {/* Pillar top */}
            <rect x="366" y="132" width="26" height="14" rx="2" fill="#1A1A1E" stroke="#3A3A40" strokeWidth="1.5" />
            {/* Pillar light */}
            <circle cx="379" cy="139" r="3" fill="#E6170F" opacity="0.5" />

            {/* Right pillar */}
            <rect x="572" y="140" width="18" height="240" rx="2" fill="#1A1A1E" stroke="#3A3A40" strokeWidth="1.5" />
            {/* Pillar top */}
            <rect x="568" y="132" width="26" height="14" rx="2" fill="#1A1A1E" stroke="#3A3A40" strokeWidth="1.5" />
            {/* Pillar light */}
            <circle cx="581" cy="139" r="3" fill="#E6170F" opacity="0.5" />

            {/* Left gate panel */}
            <g ref={gateLeftRef}>
              {/* Top rail */}
              <rect x="388" y="168" width="92" height="6" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.8" />
              {/* Bottom rail */}
              <rect x="388" y="355" width="92" height="6" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.8" />
              {/* Vertical bars */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line
                  key={`lb-${i}`}
                  x1={396 + i * 16}
                  y1="168"
                  x2={396 + i * 16}
                  y2="361"
                  stroke="#3A3A40"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              {/* Mid horizontal bar */}
              <rect x="388" y="258" width="92" height="4" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.5" />
            </g>

            {/* Right gate panel */}
            <g ref={gateRightRef}>
              {/* Top rail */}
              <rect x="480" y="168" width="92" height="6" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.8" />
              {/* Bottom rail */}
              <rect x="480" y="355" width="92" height="6" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.8" />
              {/* Vertical bars */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line
                  key={`rb-${i}`}
                  x1={488 + i * 16}
                  y1="168"
                  x2={488 + i * 16}
                  y2="361"
                  stroke="#3A3A40"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              {/* Mid horizontal bar */}
              <rect x="480" y="258" width="92" height="4" rx="1" fill="#2A2A2E" stroke="#3A3A40" strokeWidth="0.5" />
            </g>

            {/* Gate track/rail */}
            <line x1="388" y1="375" x2="572" y2="375" stroke="#2A2A2E" strokeWidth="2" />

            {/* ---- STATUS ICON ---- */}
            <g ref={statusGroupRef} opacity="0">
              {/* Shield */}
              <path
                d="M480 70 L462 80 V95 C462 108 469 116 480 120 C491 116 498 108 498 95 V80 Z"
                stroke="#E6170F"
                strokeWidth="2"
                fill="rgba(230,23,15,0.08)"
              />
              {/* Checkmark */}
              <polyline
                points="471,95 477,101 490,88"
                stroke="#E6170F"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* ACCESS GRANTED text */}
            <text
              ref={grantedTextRef}
              x="480"
              y="134"
              textAnchor="middle"
              fill="#E6170F"
              opacity="0"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                fontWeight: 500,
                letterSpacing: '0.15em',
              }}
            >
              ACCESS GRANTED
            </text>

            {/* ---- DECORATIVE ELEMENTS ---- */}
            {/* L-shaped corner marks (reticle) */}
            <g stroke="rgba(230,23,15,0.15)" strokeWidth="1">
              <polyline points="10,10 10,30" fill="none" />
              <polyline points="10,10 30,10" fill="none" />
              <polyline points="610,10 590,10" fill="none" />
              <polyline points="610,10 610,30" fill="none" />
              <polyline points="10,450 10,430" fill="none" />
              <polyline points="10,450 30,450" fill="none" />
              <polyline points="610,450 590,450" fill="none" />
              <polyline points="610,450 610,430" fill="none" />
            </g>

            {/* Grid reference marks */}
            <text x="15" y="448" fill="rgba(230,23,15,0.15)" style={{ fontFamily: 'var(--font-mono)', fontSize: '6px' }}>
              SYS.DEMO.001
            </text>
            <text x="540" y="448" fill="rgba(230,23,15,0.15)" style={{ fontFamily: 'var(--font-mono)', fontSize: '6px' }}>
              {reducedMotion ? 'STATIC' : 'LIVE'}
            </text>
          </svg>
        </div>

        {/* Spacer */}
        {!isMobile && <div />}

        {/* RIGHT — Info content */}
        <div ref={textColRef}>
          <span
            className="demo-label"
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
            // HOW IT WORKS
          </span>

          <h2
            className="demo-headline"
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
            Command. Connect.
            <br />
            Control.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="demo-step"
                style={{
                  paddingTop: 24,
                  paddingBottom: 24,
                  borderBottom:
                    i < steps.length - 1
                      ? '1px solid rgba(255,255,255,0.08)'
                      : 'none',
                  ...(reducedMotion ? { opacity: 1 } : {}),
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--color-red)',
                    letterSpacing: '0.05em',
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  {step.num}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: 'var(--color-bone)',
                    lineHeight: 1.3,
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    color: 'var(--color-silver)',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
