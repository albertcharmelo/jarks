/**
 * JARKS — Image utilities for security/surveillance themed imagery.
 */

export function unsplash(
  keyword: string,
  width = 1920,
  height = 1080,
  id?: string,
): string {
  if (id) {
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
  }
  return `https://images.unsplash.com/photo-1${keyword}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

/** Security-themed placeholder images */
export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1920&h=1080&q=80',
  surveillance: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&h=800&q=80',
  accessControl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1200&h=800&q=80',
  gates: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=1200&h=800&q=80',
  automation: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1200&h=800&q=80',
  lighting: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=800&q=80',
  monitoring: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=800&q=80',
  project1: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=800&q=80',
  project2: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&h=800&q=80',
  project3: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&h=800&q=80',
  project4: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&h=800&q=80',
  about: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=800&q=80',
  whyJarks: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&h=1000&q=80',
} as const;

export function picsum(width = 1920, height = 1080, seed?: string): string {
  const base = 'https://picsum.photos';
  if (seed) return `${base}/seed/${seed}/${width}/${height}`;
  return `${base}/${width}/${height}`;
}
