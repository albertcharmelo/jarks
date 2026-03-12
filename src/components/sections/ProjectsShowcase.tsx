import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  name: string;
  location: string;
  tags: string[];
  image: string;
}

const projects: Project[] = [
  {
    name: 'Georgetown Commercial Complex',
    location: 'Georgetown, Guyana',
    tags: ['CCTV', 'Access Control'],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=800&q=80',
  },
  {
    name: 'Demerara Industrial Facility',
    location: 'Demerara, Guyana',
    tags: ['Perimeter', 'Automation'],
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&h=800&q=80',
  },
  {
    name: 'Berbice Residential Estate',
    location: 'Berbice, Guyana',
    tags: ['Lighting', 'Surveillance'],
    image:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&h=800&q=80',
  },
  {
    name: 'Essequibo Resort & Marina',
    location: 'Essequibo, Guyana',
    tags: ['Full System'],
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&h=800&q=80',
  },
];

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect mobile and reduced motion on mount
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)');
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');

    setIsMobile(mql.matches);
    setReducedMotion(motionMql.matches);

    const handleResize = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const handleMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    mql.addEventListener('change', handleResize);
    motionMql.addEventListener('change', handleMotion);

    return () => {
      mql.removeEventListener('change', handleResize);
      motionMql.removeEventListener('change', handleMotion);
    };
  }, []);

  // GSAP horizontal scroll pinning
  useGSAP(
    () => {
      if (isMobile || reducedMotion) return;

      const section = sectionRef.current;
      const track = trackRef.current;
      const headline = headlineRef.current;
      if (!section || !track) return;

      // Wait a frame for layout to settle
      const raf = requestAnimationFrame(() => {
        const totalScrollWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        const distance = totalScrollWidth - viewportWidth;

        if (distance <= 0) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${distance}`,
            invalidateOnRefresh: true,
          },
        });

        // Fade out headline as scrolling begins
        if (headline) {
          tl.to(
            headline,
            {
              opacity: 0,
              x: -100,
              duration: 0.15,
              ease: 'power2.in',
            },
            0,
          );
        }

        // Horizontal scroll the track
        tl.to(
          track,
          {
            x: -distance,
            duration: 1,
            ease: 'none',
          },
          0,
        );
      });

      return () => {
        cancelAnimationFrame(raf);
      };
    },
    { scope: sectionRef, dependencies: [isMobile, reducedMotion] },
  );

  const showVertical = isMobile || reducedMotion;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        overflow: showVertical ? 'visible' : 'hidden',
        paddingTop: 'var(--space-section)',
        paddingBottom: showVertical ? 'var(--space-section)' : 0,
        background: 'var(--color-carbon)',
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          flexDirection: showVertical ? 'column' : 'row',
          gap: showVertical ? 24 : 40,
          alignItems: showVertical ? 'stretch' : 'center',
          height: showVertical ? 'auto' : '100vh',
          width: showVertical ? '100%' : 'max-content',
          paddingLeft: showVertical ? 'clamp(16px, 4vw, 80px)' : 'clamp(16px, 4vw, 80px)',
          paddingRight: showVertical ? 'clamp(16px, 4vw, 80px)' : 'clamp(16px, 4vw, 80px)',
        }}
      >
        {/* Headline panel */}
        <div
          ref={headlineRef}
          style={{
            flexShrink: 0,
            width: showVertical ? '100%' : '40vw',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingRight: showVertical ? 0 : 40,
            marginBottom: showVertical ? 16 : 0,
          }}
        >
          <span
            className="mono-label"
            style={{
              display: 'block',
              marginBottom: 16,
            }}
          >
            // PROJECTS
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--color-bone)',
              margin: 0,
            }}
          >
            Every Installation.
            <br />
            A Controlled Environment.
          </h2>
        </div>

        {/* Project cards */}
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} isVertical={showVertical} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  isVertical,
}: {
  project: Project;
  isVertical: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        flexShrink: 0,
        width: isVertical ? '100%' : '70vw',
        height: isVertical ? 'auto' : '70vh',
        minHeight: 400,
        borderRadius: 24,
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'scale(1.01)' : 'scale(1)',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${project.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: hovered ? 'scale(1.03)' : 'scale(1)',
        }}
      />

      {/* Darkened overlay */}
      <div
        className="overlay-darken"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: hovered ? 0.75 : 1,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Bottom content zone */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Project name */}
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#F9F8F6',
            margin: 0,
          }}
        >
          {project.name}
        </h3>

        {/* Location */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          {project.location}
        </span>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="glass-dark"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                fontWeight: 400,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.7)',
                padding: '4px 12px',
                borderRadius: 9999,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* View Project link */}
        <a
          href="#"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-heading)',
            fontSize: '0.875rem',
            fontWeight: 600,
            color: '#E6170F',
            textDecoration: 'none',
            marginTop: 8,
            transition: 'gap 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.gap = '10px';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.gap = '6px';
          }}
        >
          View Project
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ flexShrink: 0 }}
          >
            <path
              d="M3.333 8h9.334M8.667 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
