// Default configurable brand & business settings.
// Live values are loaded from the backend Settings API and override these defaults when configured.
export const DEFAULT_BRAND_CONFIG = {
  businessName: import.meta.env.VITE_BRAND_NAME || 'Marwa Star Transport',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://marwastartransport.com',
  tagline: 'Your Business Needs. Our Fleet Delivers.',
  category: 'Commercial Vehicle Rental, Refrigerated Truck Rental & Transportation Services',
  market: 'Abu Dhabi, United Arab Emirates',
  logo: '/images/logo.png',
  contactNumber: '+971 50 127 9944',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '971501279944',
  email: 'zarmuhammad1zm@gmail.com',
  address: 'Mussafah Industrial Area, Abu Dhabi, UAE',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3634.4227093256804!2d54.50202177535514!3d24.366594278255008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDIxJzU5LjciTiA1NMKwMzAnMTYuNiJF!5e0!3m2!1sen!2s!4v1798128307152!5m2!1sen!2s',
  serviceAreas: [
    'Mussafah Industrial Area',
    'Abu Dhabi City',
    'ICAD Abu Dhabi',
    'Mina Zayed',
    'Al Mafraq',
  ],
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
  heroLabel: 'COMMERCIAL VEHICLE RENTALS · ABU DHABI',
  heroHeadingLine1: 'Commercial Vehicle &',
  heroHeadingLine2: 'Refrigerated Truck Rental in Abu Dhabi',
  heroDescription:
    'Reliable commercial vehicle rental and specialized transportation solutions for businesses in Abu Dhabi.',
  trustHighlights: [
    {
      title: 'Abu Dhabi Operations',
      detail: 'Based in Mussafah Industrial Area serving businesses across Abu Dhabi.',
    },
    {
      title: 'Refrigerated & Commercial Fleet',
      detail: 'Refrigerated box trucks, chiller and freezer vehicles, vans, and pickups.',
    },
    {
      title: 'Flexible Rental Options',
      detail: 'Monthly, long-term, and operational rental arrangements tailored to your schedule.',
    },
    {
      title: 'Direct Enquiry Desk',
      detail: 'Fast quotation coordination via phone, WhatsApp, and online booking requests.',
    },
  ],
};
