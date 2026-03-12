export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: 'surveillance',
    name: 'Surveillance & CCTV',
    description: 'IP camera systems with intelligent analytics, DVR/NVR recording, and remote monitoring for complete visual coverage.',
    icon: 'camera',
  },
  {
    id: 'access-control',
    name: 'Access Control',
    description: 'Biometric readers, card access systems, and intercom solutions that regulate every point of entry.',
    icon: 'fingerprint',
  },
  {
    id: 'gates-barriers',
    name: 'Gates & Barriers',
    description: 'Automated gate systems, boom barriers, and perimeter solutions engineered for reliability.',
    icon: 'gate',
  },
  {
    id: 'smart-automation',
    name: 'Smart Automation',
    description: 'Motorized systems and IoT integration that bring intelligence to every mechanical component.',
    icon: 'cpu',
  },
  {
    id: 'security-lighting',
    name: 'Security Lighting',
    description: 'LED flood systems, motion-triggered arrays, and architectural lighting designed to eliminate blind spots.',
    icon: 'lightbulb',
  },
  {
    id: 'monitoring',
    name: 'Monitoring & Response',
    description: 'Central station monitoring, sensor networks, and alert systems with verified human response.',
    icon: 'shield',
  },
];
