import { useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';

export function SEO({ title, description }) {
  const { settings } = useSettings();
  const brand = settings?.businessName || 'Marwa Star Transport';

  useEffect(() => {
    document.title = title ? `${title} | ${brand}` : `${brand} | Commercial Vehicle & Refrigerated Truck Rentals · UAE`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description, brand]);

  return null;
}

export default SEO;
