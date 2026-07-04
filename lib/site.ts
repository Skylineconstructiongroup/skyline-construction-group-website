/** Real business details from skylineconstructions.nl */
export const site = {
  name: 'Skyline Construction Group',
  legal: 'Skyline Construction Group B.V.',
  tagline: 'Uw betrouwbare partner voor dak- en gevelrenovatie.',
  phone: '+31 (0)6 38 73 61 97',
  phoneRaw: '+31638736197',
  email: 'info@skylineconstructions.nl',
  whatsapp: 'https://wa.me/31638736197?text=Hallo%2C%20ik%20heb%20interesse%20in%20een%20gratis%20dakcheck.',
  address: { street: 'Gelderlandhaven 2B', zip: '3433 PG', city: 'Nieuwegein' },
  stats: [
    { value: '500+', label: 'Tevreden huiseigenaren' },
    { value: '15+', label: 'Jaar ervaring' },
    { value: '10 jaar', label: 'Garantie op werk' },
    { value: '4.9/5', label: 'Klantscore' },
  ],
  badges: ['VCA gecertificeerd', 'Binnen 24 uur reactie', '500+ tevreden huiseigenaren'],
} as const;

export const nav = [
  { label: 'Diensten', href: '/diensten' },
  { label: 'Projecten', href: '/projecten' },
  { label: 'Werkwijze', href: '/werkwijze' },
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
];
