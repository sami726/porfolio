export type Certificate = {
  title: string;
  issuer: string;
  date: string; // YYYY-MM or display string
  credentialUrl?: string;
  image?: string;
  tags?: string[];
};

export const certificates: Certificate[] = [
  {
    title: 'Certified Technician – Networking',
    issuer: 'Cisco',
    date: 'July 9, 2025',
    credentialUrl: '/certificates/Cert-certified%20technician%20Networking.pdf',
    tags: ['Networking', 'Cisco'],
  },
  {
    title: 'Certified Support Technician – Cybersecurity',
    issuer: 'Cisco',
    date: 'May 27, 2025',
    credentialUrl: '/certificates/Cert-certified%20support%20technician%20cyber%20security.pdf',
    tags: ['Cybersecurity', 'Cisco'],
  },
];


