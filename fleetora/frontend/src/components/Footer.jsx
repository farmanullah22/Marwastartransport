import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const { settings } = useSettings();
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to discuss commercial truck rental options in the UAE.`
  );

  const socialItems = [
    { key: 'instagram', label: 'Instagram', url: settings.socialLinks?.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: settings.socialLinks?.linkedin },
    { key: 'facebook', label: 'Facebook', url: settings.socialLinks?.facebook },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="border-t border-[#F4F4F0]/10 bg-[#0B0F15] pb-20 text-[#A7ADB7] sm:pb-0">
      <div className="container-fleet py-10 sm:py-16">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand column */}
          <div className="space-y-4 sm:space-y-5">
            <BrandLogo businessName={settings.businessName} logoUrl={settings.logo} />
            <p className="text-sm leading-relaxed text-[#A7ADB7]">
              {settings.tagline} Dedicated refrigerated commercial box truck rentals engineered for
              businesses and individuals across the United Arab Emirates.
            </p>
            <div className="flex flex-wrap gap-2">
              {(settings.serviceAreas || []).slice(0, 4).map((area) => (
                <span
                  key={area}
                  className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/70 px-2.5 py-1 text-[11px] text-[#A7ADB7]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F4F0]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D5A64A]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="transition-colors hover:text-[#D5A64A]">
                  Our Fleet
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#D5A64A]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="transition-colors hover:text-[#D5A64A]">
                  Rental Solutions
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#D5A64A]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#D5A64A]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/request-quote" className="transition-colors hover:text-[#D5A64A]">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Rental Services */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F4F0]">
              Rental Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/solutions#daily" className="transition-colors hover:text-[#D5A64A]">
                  Daily Commercial Rentals
                </Link>
              </li>
              <li>
                <Link to="/solutions#weekly" className="transition-colors hover:text-[#D5A64A]">
                  Weekly Fleet Coverage
                </Link>
              </li>
              <li>
                <Link to="/solutions#monthly" className="transition-colors hover:text-[#D5A64A]">
                  Monthly Business Contracts
                </Link>
              </li>
              <li>
                <Link to="/solutions#long-term" className="transition-colors hover:text-[#D5A64A]">
                  Long-Term Corporate Leases
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="transition-colors hover:text-[#D5A64A]">
                  Refrigerated Box Trucks
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F4F0]">
              UAE Operations Desk
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                <a
                  href={`tel:${String(settings.contactNumber || '').replace(/\s+/g, '')}`}
                  className="hover:text-[#D5A64A]"
                >
                  {settings.contactNumber}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                <a href={`mailto:${settings.email}`} className="break-all hover:text-[#D5A64A]">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                <span>{settings.address}</span>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D5A64A]/40 bg-[#191F29] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F0] transition-colors hover:border-[#D5A64A] hover:text-[#D5A64A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D5A64A]" />
                  WhatsApp Direct
                </a>
              </li>
            </ul>

            {socialItems.length > 0 && (
              <div className="mt-5 flex items-center gap-4 text-xs uppercase tracking-[0.14em]">
                {socialItems.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A7ADB7] hover:text-[#D5A64A]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#F4F4F0]/10 pt-7 text-xs sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. Commercial Vehicle &amp; Refrigerated
            Truck Rentals · UAE.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F4F4F0]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#F4F4F0]">
              Terms &amp; Conditions
            </Link>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-[#A7ADB7]/80 hover:text-[#D5A64A]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
