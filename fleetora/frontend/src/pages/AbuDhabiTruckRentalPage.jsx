import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle, Phone, Truck, Calendar, ShieldCheck } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

const ABU_DHABI_FAQS = [
  {
    q: 'Where is Marwa Star Transport located in Abu Dhabi?',
    a: 'We operate from Mussafah Industrial Area, Abu Dhabi, UAE, providing commercial vehicle rental and transportation coordination across Abu Dhabi.',
  },
  {
    q: 'Which commercial truck types can I rent in Abu Dhabi?',
    a: 'Our fleet options cover refrigerated box trucks, chiller trucks, freezer trucks, commercial box trucks, pickup trucks, chiller vans, and freezer vans.',
  },
  {
    q: 'Do you offer monthly and long-term truck rental in Abu Dhabi?',
    a: 'Yes. Businesses can request daily, weekly, monthly, or long-term commercial vehicle rental quotations tailored to their operational needs.',
  },
  {
    q: 'How do I confirm truck availability in Abu Dhabi?',
    a: 'Submit a request on our Request a Quote page, call +971 50 127 9944, or message us on WhatsApp so our Mussafah operations desk can verify availability.',
  },
];

export function AbuDhabiTruckRentalPage() {
  const { settings } = useSettings();
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am looking for commercial truck rental in Abu Dhabi. Please share availability and quotation details.`
  );
  const phoneHref = `tel:${String(settings.contactNumber || '+971501279944').replace(/\s+/g, '')}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: settings.businessName,
      url: `${siteUrl}/truck-rental-abu-dhabi`,
      image: `${siteUrl}/images/services/abu-dhabi-commercial-fleet.jpg`,
      telephone: settings.contactNumber,
      email: settings.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: settings.address,
        addressLocality: 'Abu Dhabi',
        addressCountry: 'AE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 24.366594,
        longitude: 54.502022,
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
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Truck Rental Abu Dhabi',
          item: `${siteUrl}/truck-rental-abu-dhabi`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ABU_DHABI_FAQS.map((item) => ({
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
        title="Truck Rental Abu Dhabi | Commercial & Refrigerated Trucks"
        description="Commercial truck rental in Abu Dhabi from Mussafah Industrial Area. Rent refrigerated trucks, chiller and freezer vehicles, box trucks, and monthly business fleets."
        keywords="Truck Rental Abu Dhabi, commercial truck rental Mussafah, refrigerated truck rental Abu Dhabi, monthly truck hire Abu Dhabi"
        image="/images/services/abu-dhabi-commercial-fleet.jpg"
        structuredData={structuredData}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Truck Rental Abu Dhabi' }]} />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#D5A64A] pl-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                <MapPin className="h-3.5 w-3.5" />
                Mussafah Industrial Area · Abu Dhabi
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
                Truck Rental Abu Dhabi
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                Marwa Star Transport operates directly from Mussafah Industrial Area in Abu Dhabi,
                providing commercial truck rental, refrigerated vehicles, chiller and freezer units,
                enclosed box trucks, and monthly fleet solutions exclusively for Abu Dhabi
                businesses.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/request-quote" className="btn-primary w-full sm:w-auto">
                  Request a Quote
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
                  src="/images/services/abu-dhabi-commercial-fleet.jpg"
                  alt="Commercial refrigerated box truck fleet parked in Abu Dhabi"
                  width="1200"
                  height="900"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Abu Dhabi Fleet & Rental Categories */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-fleet space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <Truck className="h-6 w-6 text-[#D5A64A]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F4F4F0]">
                Refrigerated, Chiller &amp; Freezer Vehicles
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">
                Purpose-built insulated trucks and vans for fresh produce, catering kitchens, frozen
                foods, and temperature-sensitive distribution in Abu Dhabi.
              </p>
            </div>
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <ShieldCheck className="h-6 w-6 text-[#D5A64A]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F4F4F0]">
                Commercial Box &amp; Pickup Trucks
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">
                Enclosed commercial box trucks and pickup trucks supporting warehouse freight, retail
                replenishment, and industrial deliveries across Abu Dhabi.
              </p>
            </div>
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
              <Calendar className="h-6 w-6 text-[#D5A64A]" />
              <h2 className="mt-4 font-display text-xl font-semibold text-[#F4F4F0]">
                Monthly &amp; Long-Term Options
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">
                Flexible monthly and long-term commercial truck rental terms aligned with your active
                Abu Dhabi contracts, with or without a driver.
              </p>
            </div>
          </div>

          {/* Abu Dhabi Service Areas + Map */}
          <div className="grid gap-8 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                Abu Dhabi Location &amp; Service Areas
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">
                Serving Mussafah &amp; Abu Dhabi Commercial Hubs
              </h2>
              <p className="text-sm leading-relaxed text-[#A7ADB7]">{settings.address}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {(settings.serviceAreas || []).map((area) => (
                  <span
                    key={area}
                    className="rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] px-3 py-1.5 text-xs text-[#F4F4F0]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="border-t border-[#F4F4F0]/10 pt-4 text-sm text-[#A7ADB7]">
                <p>
                  Phone / WhatsApp:{' '}
                  <a href={phoneHref} className="font-medium text-[#D5A64A] hover:underline">
                    {settings.contactNumber}
                  </a>
                </p>
                {settings.email && (
                  <p className="mt-1 break-all">
                    Email:{' '}
                    <a href={`mailto:${settings.email}`} className="hover:text-[#D5A64A]">
                      {settings.email}
                    </a>
                  </p>
                )}
              </div>
            </div>

            {settings.mapEmbedUrl && (
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] sm:aspect-[16/9]">
                  <iframe
                    src={settings.mapEmbedUrl}
                    title="Marwa Star Transport Mussafah Abu Dhabi Location Map"
                    className="h-full w-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            )}
          </div>

          {/* All 9 Specialized Services Links */}
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">
              Dedicated Abu Dhabi Rental &amp; Transport Services
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  to={`/${service.slug}`}
                  className="group flex items-center justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 transition-colors hover:border-[#D5A64A]/45"
                >
                  <span className="text-sm font-medium text-[#F4F4F0] group-hover:text-[#D5A64A]">
                    {service.h1}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#D5A64A]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#141A24] py-12 sm:py-16">
        <div className="container-fleet">
          <h2 className="font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
            Abu Dhabi Truck Rental FAQs
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ABU_DHABI_FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F4F0]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AbuDhabiTruckRentalPage;
