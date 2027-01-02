import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Truck,
  Building2,
  Calendar,
} from 'lucide-react';
import { getServiceBySlug, SERVICES_DATA } from '../data/servicesData';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function ServiceDetailPage({ slug }) {
  const { settings } = useSettings();
  const service = getServiceBySlug(slug);

  if (!service) {
    return null;
  }

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const pageUrl = `${siteUrl}/${service.slug}`;
  const relatedServices = (service.relatedSlugs || [])
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am interested in ${service.name} in Abu Dhabi. Please share availability and quotation details.`
  );

  const phoneHref = `tel:${String(settings.contactNumber || '+971501279944').replace(/\s+/g, '')}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.h1,
      serviceType: service.name,
      description: service.seoDescription,
      url: pageUrl,
      image: service.image.startsWith('http') ? service.image : `${siteUrl}${service.image}`,
      provider: {
        '@type': 'LocalBusiness',
        name: settings.businessName,
        telephone: settings.contactNumber,
        address: {
          '@type': 'PostalAddress',
          streetAddress: settings.address,
          addressLocality: 'Abu Dhabi',
          addressCountry: 'AE',
        },
      },
      areaServed: {
        '@type': 'City',
        name: 'Abu Dhabi',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
        { '@type': 'ListItem', position: 3, name: service.name, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        keywords={service.seoKeywords}
        image={service.image}
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs
            items={[
              { label: 'Services', to: '/services' },
              { label: service.name },
            ]}
          />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-block border-l-2 border-[#D5A64A] pl-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                {service.heroBadge}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold text-[#F4F4F0] sm:text-4xl lg:text-5xl">
                {service.h1}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                {service.shortDescription}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/request-quote" className="btn-primary w-full sm:w-auto">
                  Request a Quotation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                  WhatsApp Enquiry
                </a>
                <a href={phoneHref} className="btn-secondary w-full sm:w-auto">
                  <Phone className="h-4 w-4 text-[#D5A64A]" />
                  {settings.contactNumber}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#F4F4F0]/15 bg-[#10151D]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width="1200"
                  height="900"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview & Benefits */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-fleet grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                Service Overview
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                {service.name} Solutions in Abu Dhabi
              </h2>
            </div>
            {service.overview.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <h3 className="font-display text-lg font-semibold text-[#F4F4F0]">
                Key Service Benefits
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#F4F4F0]/90">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vehicle, Industries & Rental Info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                <Truck className="h-4 w-4" />
                Vehicle Information
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7]">{service.vehicleInfo}</p>
              <Link
                to="/fleet"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5A64A] hover:underline"
              >
                Browse Available Fleet
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                <Building2 className="h-4 w-4" />
                Industries Served in Abu Dhabi
              </div>
              <ul className="mt-3.5 space-y-2 text-sm text-[#A7ADB7]">
                {service.industries.map((ind) => (
                  <li key={ind} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D5A64A]" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#D5A64A]/35 bg-[#191F29] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                <Calendar className="h-4 w-4" />
                Rental &amp; Dispatch Details
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7]">{service.rentalInfo}</p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link to="/request-quote" className="btn-primary w-full">
                  Request a Quotation
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                  WhatsApp Abu Dhabi Desk
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#141A24] py-12 sm:py-16">
        <div className="container-fleet">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
            Service Questions
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F4F0]">{faq.q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-[#F4F4F0]/10 py-12 sm:py-16">
        <div className="container-fleet">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                Explore More
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0]">
                Related Abu Dhabi Services
              </h2>
            </div>
            <Link to="/truck-rental-abu-dhabi" className="btn-secondary shrink-0">
              Truck Rental Abu Dhabi Guide
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {(relatedServices.length > 0 ? relatedServices : SERVICES_DATA.slice(0, 3)).map(
              (rel) => (
                <Link
                  key={rel.slug}
                  to={`/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 transition-colors hover:border-[#D5A64A]/45"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                      {rel.heroBadge}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#F4F4F0] group-hover:text-[#D5A64A]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#A7ADB7]">{rel.shortDescription}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5A64A]">
                    View Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ServiceDetailPage;
