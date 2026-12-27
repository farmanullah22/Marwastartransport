// Default configurable brand & business settings.
// Live values are loaded from the backend Settings API and override these defaults when configured.
export const DEFAULT_BRAND_CONFIG = {
  businessName: import.meta.env.VITE_BRAND_NAME || 'Marwa Star Transport',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://marwastartransport.com',
  tagline: 'Your Business Needs. Our Fleet Delivers.',
  category: 'Commercial Vehicle & Refrigerated Truck Rentals',
  market: 'United Arab Emirates',
  logo: '/images/logo.png',
  contactNumber: '+971 50 1279944',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '971501279944',
  email: 'zarmuhammad1zm@gmail.com',
  address: 'Mussafah Industrial Area, Abu Dhabi, United Arab Emirates',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3634.4227093256804!2d54.50202177535514!3d24.366594278255008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDIxJzU5LjciTiA1NMKwMzAnMTYuNiJF!5e0!3m2!1sen!2s!4v1798128307152!5m2!1sen!2s',
  serviceAreas: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'UAE-Wide Commercial Routes'],
  socialLinks: {
    instagram: '',
    linkedin: '',
    facebook: '',
  },
  colors: {
    primaryBg: '#10151D',
    secondaryBg: '#191F29',
    accentGold: '#D5A64A',
    white: '#F4F4F0',
    mutedText: '#A7ADB7',
  },
  heroLabel: 'COMMERCIAL VEHICLE RENTALS · UAE',
  heroHeadingLine1: 'YOUR BUSINESS NEEDS.',
  heroHeadingLine2: 'OUR FLEET DELIVERS.',
  heroDescription: 'Reliable refrigerated truck rental solutions designed to keep your business moving.',
  trustHighlights: [
    { title: '24/7 Transport Support', detail: 'Round-the-clock dispatch coordination and commercial rental assistance.' },
    { title: '1–10 TON Fleet Options', detail: 'Commercial refrigerated box trucks sized from 1 to 10 ton payloads.' },
    { title: 'UAE-WIDE Service Coverage', detail: 'Serving Abu Dhabi, Dubai, Sharjah, and inter-emirate commercial routes.' },
    { title: 'Flexible Rental Terms', detail: 'Daily, weekly, monthly, and long-term business rental plans.' },
  ],
};
