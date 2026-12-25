import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { DEFAULT_BRAND_CONFIG } from '../config/brand';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_BRAND_CONFIG);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      const { data } = await api.get('/settings');
      if (data?.settings) {
        const s = data.settings;
        setSettings({
          ...DEFAULT_BRAND_CONFIG,
          ...s,
          heroLabel: s.websiteContent?.heroLabel || DEFAULT_BRAND_CONFIG.heroLabel,
          heroHeadingLine1: s.websiteContent?.heroHeadingLine1 || DEFAULT_BRAND_CONFIG.heroHeadingLine1,
          heroHeadingLine2: s.websiteContent?.heroHeadingLine2 || DEFAULT_BRAND_CONFIG.heroHeadingLine2,
          heroDescription: s.websiteContent?.heroDescription || DEFAULT_BRAND_CONFIG.heroDescription,
          aboutSummary: s.websiteContent?.aboutSummary || '',
          trustHighlights:
            s.websiteContent?.trustHighlights?.length > 0
              ? s.websiteContent.trustHighlights
              : DEFAULT_BRAND_CONFIG.trustHighlights,
        });
      }
    } catch (_err) {
      // Fallback gracefully to DEFAULT_BRAND_CONFIG if backend is unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
