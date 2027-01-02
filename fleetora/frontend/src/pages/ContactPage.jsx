import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function ContactPage() {
  const { settings } = useSettings();
  const [form, setForm] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '+971 ',
    subject: 'Commercial Truck Rental Enquiry',
    preferredContact: 'WhatsApp',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Valid email is required.';
    if (!/^\+?[0-9\s-]{8,20}$/.test(form.phone.trim())) next.phone = 'Valid phone is required.';
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = 'Please enter your enquiry details.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { data } = await api.post('/enquiries', form);
      setSubmitted(data.enquiry);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Unable to send enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to speak with your fleet team regarding a UAE commercial truck rental.`
  );

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="Contact Us | Abu Dhabi Operations Desk"
        description={`Contact ${settings.businessName} (${settings.contactNumber}) in Mussafah Industrial Area, Abu Dhabi for commercial vehicle and refrigerated truck rentals.`}
        keywords="Marwa Star Transport contact, refrigerated truck rental Mussafah Abu Dhabi, commercial truck WhatsApp Abu Dhabi"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${siteUrl}/contact` },
          ],
        }}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Abu Dhabi Operations Desk
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Contact Our Abu Dhabi Team
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Speak directly with our Mussafah operations coordinators for commercial vehicle rentals,
            refrigerated truck quotations, or monthly fleet enquiries in Abu Dhabi.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="container-fleet grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#F4F4F0]">
                Direct Channels
              </h2>
              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                      Telephone
                    </span>
                    <a
                      href={`tel:${String(settings.contactNumber || '').replace(/\s+/g, '')}`}
                      className="mt-1 block text-[#F4F4F0] hover:text-[#D5A64A]"
                    >
                      {settings.contactNumber}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                      Email
                    </span>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-1 block break-all text-[#F4F4F0] hover:text-[#D5A64A]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                      UAE Location
                    </span>
                    <span className="mt-1 block text-[#F4F4F0]">{settings.address}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#F4F4F0]/10 pt-6">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                Service Corridors
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {(settings.serviceAreas || []).map((area) => (
                  <span
                    key={area}
                    className="rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] px-3 py-1.5 text-xs text-[#F4F4F0]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            {submitted ? (
              <div className="rounded-sm border border-[#D5A64A]/40 bg-[#191F29] p-8">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F4F4F0]">
                  Enquiry Received
                </h2>
                <p className="mt-2 text-sm text-[#A7ADB7]">
                  Reference <span className="font-mono text-[#D5A64A]">{submitted.reference}</span>{' '}
                  has been logged. Our operations team will respond via your preferred channel.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      settings.whatsappNumber,
                      `Hello ${settings.businessName}, following up on enquiry ${submitted.reference} (${submitted.subject}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Follow Up on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm((prev) => ({ ...prev, message: '' }));
                    }}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 sm:p-8 lg:p-9"
              >
                <h2 className="font-display text-xl font-semibold text-[#F4F4F0]">
                  Send a General Enquiry
                </h2>

                {serverError && (
                  <div className="mt-4 flex items-center gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    {serverError}
                  </div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Your Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="input-dark"
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Company Name
                    </label>
                    <input
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.ae"
                      className="input-dark"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+971 50 000 0000"
                      className="input-dark"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Subject
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Preferred Contact
                    </label>
                    <select
                      name="preferredContact"
                      value={form.preferredContact}
                      onChange={handleChange}
                      className="input-dark"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Phone">Phone Call</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your commercial transport requirements..."
                      className="input-dark resize-y"
                    />
                    {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button type="submit" disabled={submitting} className="btn-primary min-w-[200px]">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Enquiry'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Location */}
        {settings.mapEmbedUrl && (
          <div className="container-fleet mt-10 sm:mt-14">
            <div className="overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
              <div className="flex flex-col justify-between gap-3 border-b border-[#F4F4F0]/10 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                    Location Pin · UAE
                  </span>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#F4F4F0]">
                    {settings.address}
                  </h2>
                </div>
                <a
                  href="https://maps.google.com/?q=24.366594,54.502022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full py-2.5 px-4 sm:w-auto"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D5A64A]" />
                  Open in Google Maps
                </a>
              </div>
              <div className="aspect-[4/3] w-full bg-[#10151D] sm:aspect-[16/7]">
                <iframe
                  src={settings.mapEmbedUrl}
                  title={`${settings.businessName} Location Map`}
                  className="h-full w-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default ContactPage;
