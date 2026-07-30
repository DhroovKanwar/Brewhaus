export const SITE = {
  name: 'Brewhaus & Co.',
  shortName: 'Brewhaus',
  tagline: 'Slow-brewed. Warmly served.',
  description:
    'A modern specialty coffee house serving thoughtfully sourced coffee, tea, and all-day comfort food.',
  phone: '+1 (415) 555-0142',
  email: 'hello@brewhausandco.com',
  address: '214 Maple Grove Street, Downtown District',
  hours: [
    { day: 'Monday – Friday', time: '7:00 AM – 9:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 10:00 PM' },
    { day: 'Sunday', time: '8:00 AM – 8:00 PM' },
  ],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    pinterest: 'https://pinterest.com',
  },
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Menu', path: '/menu' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_LINKS = {
  explore: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Menu', path: '/menu' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Testimonials', path: '/testimonials' },
  ],
  support: [
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
    { label: 'Reservation', path: '/reservation' },
    { label: 'Blog', path: '/blog' },
  ],
};
