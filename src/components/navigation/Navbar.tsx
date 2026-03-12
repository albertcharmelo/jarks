import { useState, useEffect, useCallback, useRef } from 'react';
import { navigation } from '@/data/navigation';

const SCROLL_THRESHOLD = 80;
const HIDE_DELTA = 8;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;

    setScrolled(y > SCROLL_THRESHOLD);

    // Hide on scroll down, show on scroll up (only after threshold)
    if (y > SCROLL_THRESHOLD) {
      const delta = y - lastScrollY.current;
      if (delta > HIDE_DELTA) setHidden(true);
      else if (delta < -HIDE_DELTA) setHidden(false);
    } else {
      setHidden(false);
    }

    lastScrollY.current = y;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 30,
          transform: hidden && !mobileOpen ? 'translateY(-100%)' : 'translateY(0)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, backdrop-filter 0.3s ease',
          background: scrolled ? 'rgba(10, 10, 11, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 72,
            paddingLeft: 'clamp(16px, 4vw, 80px)',
            paddingRight: 'clamp(16px, 4vw, 80px)',
          }}
        >
          {/* Logo */}
          <a
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                backgroundColor: 'var(--color-red)',
                borderRadius: 2,
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.25rem',
                color: 'var(--color-bone)',
                letterSpacing: '-0.02em',
              }}
            >
              JARKS
            </span>
          </a>

          {/* Center nav links — desktop */}
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
            className="max-lg:hidden"
          >
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--color-silver)',
                    textDecoration: 'none',
                    transition: 'color 0.25s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-bone)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-silver)';
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side — CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a
              href="/contact"
              className="max-lg:hidden"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 40,
                padding: '0 24px',
                backgroundColor: 'var(--color-red)',
                color: 'var(--color-bone)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.875rem',
                fontWeight: 600,
                borderRadius: 8,
                textDecoration: 'none',
                transition: 'background 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-red-dark)';
                e.currentTarget.style.boxShadow = '0 0 40px rgba(230, 23, 15, 0.22)';
                e.currentTarget.style.transform = 'scale(1.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-red)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Get a Quote
            </a>

            {/* Hamburger — mobile */}
            <button
              className="lg:hidden"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                width: 40,
                height: 40,
                padding: 0,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 50,
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: 22,
                  height: 2,
                  backgroundColor: 'var(--color-bone)',
                  borderRadius: 1,
                  transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
                  transform: mobileOpen ? 'translateY(1px) rotate(45deg)' : 'translateY(-4px)',
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: 22,
                  height: 2,
                  backgroundColor: 'var(--color-bone)',
                  borderRadius: 1,
                  transition: 'opacity 0.2s ease',
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: 22,
                  height: 2,
                  backgroundColor: 'var(--color-bone)',
                  borderRadius: 1,
                  transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
                  transform: mobileOpen ? 'translateY(-1px) rotate(-45deg)' : 'translateY(4px)',
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 29,
          backgroundColor: 'rgba(10, 10, 11, 0.92)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          transition: 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="lg:hidden"
      >
        <nav>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {navigation.map((item, i) => (
              <li
                key={item.href}
                style={{
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.06}s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.06}s`,
                }}
              >
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: 600,
                    color: 'var(--color-bone)',
                    textDecoration: 'none',
                    letterSpacing: '-0.02em',
                    transition: 'color 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-red)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-bone)';
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile CTA */}
        <a
          href="/contact"
          onClick={() => setMobileOpen(false)}
          style={{
            marginTop: 48,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 48,
            padding: '0 32px',
            backgroundColor: 'var(--color-red)',
            color: 'var(--color-bone)',
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: 8,
            textDecoration: 'none',
            opacity: mobileOpen ? 1 : 0,
            transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
            transition: `opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + navigation.length * 0.06}s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + navigation.length * 0.06}s, background 0.25s ease`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-red-dark)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-red)';
          }}
        >
          Get a Quote
        </a>
      </div>
    </>
  );
}
