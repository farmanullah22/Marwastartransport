import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function ServicesPage() {
  const { settings } = useSettings();
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a commercial vehicle rental quote in Abu Dhabi.`
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Commercial Vehicle & Refrigerated Truck Rental Services in Abu Dhabi',
      url: `${siteUrl}/services`,
      description:
        'Explore refrigerated truck, chiller truck, freezer truck, commercial box truck, chiller van, freezer van, monthly rental, frozen food, and pharmaceutical transport services in Abu Dhabi.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Commercial Vehicle & Refrigerated Truck Rental Services Abu Dhabi"
        description="Explore all 9 commercial vehicle rental and specialized cold-chain transportation services by Marwa Star Transport in Mussafah, Abu Dhabi."
        keywords="commercial truck rental services Abu Dhabi, refrigerated truck rental, chiller truck Abu Dhabi, freezer truck Abu Dhabi, box truck Mussafah"
        structuredData={structuredData}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Abu Dhabi Operations · Mussafah
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Commercial Vehicle &amp; Cold-Chain Services in Abu Dhabi
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Marwa Star Transport delivers specialized refrigerated trucks, chiller and freezer
            vehicles, commercial box trucks, and flexible monthly rental solutions for businesses in
            Abu Dhabi.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-fleet">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] transition-all duration-300 hover:border-[#D5A64A]/45 hover:shadow-panel"
              >
                <Link
                  to={`/${service.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-[#10151D]"
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width="1200"
                    height="900"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10151D]/85 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D5A64A]">
                    {service.heroBadge}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h2 className="font-display text-xl font-semibold text-[#F4F4F0] transition-colors group-hover:text-[#D5A64A]">
                    <Link to={`/${service.slug}`}>{service.name}</Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">
                    {service.shortDescription}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#F4F4F0]/10 pt-4 text-xs text-[#A7ADB7]">
                    {service.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D5A64A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 grid grid-cols-1 gap-2.5 pt-2 min-[380px]:grid-cols-2">
                    <Link to={`/${service.slug}`} className="btn-secondary px-3 py-2.5 text-[11px]">
                      Learn More
                    </Link>
                    <Link to="/request-quote" className="btn-primary px-3 py-2.5 text-[11px]">
                      Request Quote
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Abu Dhabi Hub Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-[#D5A64A]/35 bg-[#191F29] p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                <MapPin className="h-4 w-4" />
                Abu Dhabi Operations
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0]">
                Looking for Commercial Truck Rental in Abu Dhabi?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
                Explore our dedicated Abu Dhabi commercial truck rental guide or reach our Mussafah
                desk directly for availability and tailored quotations.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/truck-rental-abu-dhabi" className="btn-secondary w-full sm:w-auto">
                Truck Rental Abu Dhabi
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
