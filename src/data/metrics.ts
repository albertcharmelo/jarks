export interface Metric {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  description: string;
}

export const metrics: Metric[] = [
  {
    value: '350+',
    numericValue: 350,
    suffix: '+',
    label: 'Secured Properties',
    description: 'Residential, commercial, and industrial installations across Guyana.',
  },
  {
    value: '99.7%',
    numericValue: 99.7,
    suffix: '%',
    label: 'System Uptime',
    description: 'Redundant monitoring ensures continuous protection.',
  },
  {
    value: '< 4min',
    numericValue: 4,
    suffix: 'min',
    label: 'Average Response Time',
    description: 'From alert to verified human response.',
  },
  {
    value: '12+',
    numericValue: 12,
    suffix: '+',
    label: 'Years of Operations',
    description: 'Trusted since our founding, growing every year.',
  },
];

export const marqueeItems = [
  'SECURITY SYSTEMS',
  'SURVEILLANCE',
  'ACCESS CONTROL',
  'AUTOMATION',
  'PERIMETER DEFENSE',
  'SMART LIGHTING',
  'MONITORING',
];
