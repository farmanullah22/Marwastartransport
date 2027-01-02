import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake, ShieldCheck, MapPin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function AboutPage() {
  const { settings } = useSettings();
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="About Us | Commercial Vehicle Rental Abu Dhabi"
        description={`Learn about ${settings.businessName}, a commercial vehicle and refrigerated truck rental company based in Mussafah Industrial Area, Abu Dhabi.`}
        keywords="Marwa Star Transport, commercial vehicle rental Abu Dhabi, refrigerated transport Mussafah, Abu Dhabi fleet rental"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${siteUrl}/about` },
          ],
        }}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            About {settings.businessName}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Commercial &amp; Refrigerated Transport Solutions in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            {settings.aboutSummary ||
              `${settings.businessName} provides commercial vehicle rental and specialized transportation solutions for businesses in Abu Dhabi from Mussafah Industrial Area.`}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-fleet grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
              <img
                src="/images/isuzu-front.webp"
                alt="White Isuzu refrigerated commercial box truck in Abu Dhabi"
                width="1152"
                height="864"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
              Our Abu Dhabi Focus
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F4F4F0]">
              Dedicated Commercial Fleet Operations in Mussafah
            </h2>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              {settings.businessName} focuses on commercial vehicle rental and specialized
              transportation—offering refrigerated box trucks, chiller trucks, freezer trucks,
              commercial box trucks, pickup trucks, chiller vans, and freezer vans for Abu Dhabi
              organizations.
            </p>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              We serve food businesses, frozen food distributors, restaurants and catering kitchens,
              commercial businesses, and pharmaceutical businesses (subject to verified transportation
              capabilities) with responsive quotation coordination and flexible rental durations.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <MapPin className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">Mussafah Base</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Abu Dhabi, UAE
                </p>
              </div>
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <Snowflake className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">Cold-Chain</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Chiller &amp; Freezer
                </p>
              </div>
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <ShieldCheck className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">Direct Desk</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Quote &amp; Dispatch
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/services" className="btn-primary">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/truck-rental-abu-dhabi" className="btn-secondary">
                Truck Rental Abu Dhabi
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
