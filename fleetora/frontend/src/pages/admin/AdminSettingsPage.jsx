import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import SEO from '../../components/SEO';

export function AdminSettingsPage() {
  const { refreshSettings } = useSettings();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/settings')
      .then((res) => {
        const s = res.data.settings;
        setForm({
          businessName: s.businessName || 'Marwa Star Transport',
          logo: s.logo || '/images/logo.png',
          tagline: s.tagline || '',
          contactNumber: s.contactNumber || '',
          whatsappNumber: s.whatsappNumber || '',
          email: s.email || '',
          address: s.address || '',
          mapEmbedUrl: s.mapEmbedUrl || '',
          serviceAreasText: (s.serviceAreas || []).join(', '),
          socialLinks: {
            instagram: s.socialLinks?.instagram || '',
            linkedin: s.socialLinks?.linkedin || '',
            facebook: s.socialLinks?.facebook || '',
          },
          websiteContent: {
            heroLabel: s.websiteContent?.heroLabel || '',
            heroHeadingLine1: s.websiteContent?.heroHeadingLine1 || '',
            heroHeadingLine2: s.websiteContent?.heroHeadingLine2 || '',
            heroDescription: s.websiteContent?.heroDescription || '',
            aboutSummary: s.websiteContent?.aboutSummary || '',
          },
        });
      })
      .catch(() => setError('Failed to load settings.'))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const payload = {
        businessName: form.businessName,
        logo: form.logo,
        tagline: form.tagline,
        contactNumber: form.contactNumber,
        whatsappNumber: form.whatsappNumber,
        email: form.email,
        address: form.address,
        mapEmbedUrl: form.mapEmbedUrl,
        serviceAreas: form.serviceAreasText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        socialLinks: form.socialLinks,
        websiteContent: form.websiteContent,
      };

      await api.put('/settings', payload);
      await refreshSettings();
      setMessage('Website settings saved and applied across the platform.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading || !form) {
    return <div className="p-8 text-sm text-[#A7ADB7]">Loading configurable brand settings...</div>;
  }

  return (
    <>
      <SEO title="Website Settings" noIndex />
      <div className="max-w-4xl space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Website Settings</h2>
          <p className="mt-1 text-sm text-[#A7ADB7]">
            Configure business identity, UAE contact details, WhatsApp routing, and homepage copy.
          </p>
        </div>

        {message && (
          <div className="flex items-center gap-2 rounded-sm border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {message}
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 text-rose-400" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Business Name
              </label>
              <input
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Custom Logo URL (Leave blank for geometric brand mark)
              </label>
              <input
                value={form.logo}
                onChange={(e) => setForm({ ...form, logo: e.target.value })}
                placeholder="https://... or /images/logo.png"
                className="input-dark"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Brand Tagline
              </label>
              <input
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                UAE Contact Number
              </label>
              <input
                value={form.contactNumber}
                onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                WhatsApp Number (Digits only, e.g. 971501234567)
              </label>
              <input
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Public Contact Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Business Address (UAE)
              </label>
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="input-dark"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                Google Maps Embed URL
              </label>
              <input
                value={form.mapEmbedUrl}
                onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })}
                placeholder="https://www.google.com/maps/embed?..."
                className="input-dark"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                UAE Service Locations (comma separated)
              </label>
              <input
                value={form.serviceAreasText}
                onChange={(e) => setForm({ ...form, serviceAreasText: e.target.value })}
                className="input-dark"
              />
            </div>
          </div>

          <div className="border-t border-[#F4F4F0]/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
              Social Media Links
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {['instagram', 'linkedin', 'facebook'].map((net) => (
                <div key={net}>
                  <label className="mb-1 block text-xs capitalize text-[#A7ADB7]">{net}</label>
                  <input
                    value={form.socialLinks[net]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        socialLinks: { ...form.socialLinks, [net]: e.target.value },
                      })
                    }
                    placeholder="https://..."
                    className="input-dark"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#F4F4F0]/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
              Website Copy
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-[#A7ADB7]">Hero Eyebrow Label</label>
                <input
                  value={form.websiteContent.heroLabel}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      websiteContent: { ...form.websiteContent, heroLabel: e.target.value },
                    })
                  }
                  className="input-dark"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#A7ADB7]">Hero Heading Line 1</label>
                <input
                  value={form.websiteContent.heroHeadingLine1}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      websiteContent: { ...form.websiteContent, heroHeadingLine1: e.target.value },
                    })
                  }
                  className="input-dark"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#A7ADB7]">Hero Heading Line 2</label>
                <input
                  value={form.websiteContent.heroHeadingLine2}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      websiteContent: { ...form.websiteContent, heroHeadingLine2: e.target.value },
                    })
                  }
                  className="input-dark"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-[#A7ADB7]">Hero Description</label>
                <textarea
                  rows={2}
                  value={form.websiteContent.heroDescription}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      websiteContent: { ...form.websiteContent, heroDescription: e.target.value },
                    })
                  }
                  className="input-dark"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-[#A7ADB7]">About Summary</label>
                <textarea
                  rows={3}
                  value={form.websiteContent.aboutSummary}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      websiteContent: { ...form.websiteContent, aboutSummary: e.target.value },
                    })
                  }
                  className="input-dark"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-[#F4F4F0]/10 pt-5">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Website Settings
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AdminSettingsPage;
