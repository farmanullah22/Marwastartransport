import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Snowflake,
  ShieldCheck,
  Clock,
  FileCheck2,
  Briefcase,
  Utensils,
  Store,
  Truck,
  Building2,
  HeartPulse,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SERVICES_DATA } from '../data/servicesData';
import SEO from '../components/SEO';
import VehicleCard from '../components/VehicleCard';

const FLEET_CATEGORIES = [
  {
    name: 'Refrigerated Box Trucks',
    detail: 'Insulated commercial trucks with active cooling hardware for temperature-controlled loads.',
    to: '/refrigerated-truck-rental-abu-dhabi',
  },
  {
    name: 'Chiller Trucks',
    detail: 'Chilled commercial transport suited for fresh produce, dairy, beverages, and catering.',
    to: '/chiller-truck-rental-abu-dhabi',
  },
  {
    name: 'Freezer Trucks',
    detail: 'Insulated freezer box trucks dedicated to frozen food and cold-storage cargo in Abu Dhabi.',
    to: '/freezer-truck-rental-abu-dhabi',
  },
  {
    name: 'Commercial Box Trucks',
    detail: 'Enclosed dry cargo box trucks protecting commercial freight, retail stock, and equipment.',
    to: '/commercial-box-truck-rental-abu-dhabi',
  },
  {
    name: 'Pickup Trucks',
    detail: 'Practical commercial pickup transport for flexible business deliveries across Abu Dhabi.',
    to: '/truck-rental-abu-dhabi',
  },
  {
    name: 'Chiller Vans',
    detail: 'Compact chilled delivery vans suited for urban routes and tight commercial entrances.',
    to: '/chiller-van-rental-abu-dhabi',
  },
  {
    name: 'Freezer Vans',
    detail: 'Compact freezer transport options for smaller frozen consignments in Abu Dhabi.',
    to: '/freezer-van-rental-abu-dhabi',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: MapPin,
    title: 'Mussafah, Abu Dhabi Base',
    text: 'Focused local operations in Mussafah Industrial Area serving commercial businesses across Abu Dhabi.',
  },
  {
    icon: Snowflake,
    title: 'Specialized Cold-Chain & Box Fleet',
    text: 'Refrigerated box trucks, chiller and freezer trucks, vans, commercial box trucks, and pickup trucks.',
  },
  {
    icon: Clock,
    title: 'Flexible Rental Durations',
    text: 'Daily, weekly, monthly, and long-term rental enquiries tailored to your commercial schedule.',
  },
  {
    icon: FileCheck2,
    title: 'Schedule-Verified Bookings',
    text: 'Every rental enquiry is reviewed by our team to confirm vehicle readiness and avoid schedule overlaps.',
  },
  {
    icon: Briefcase,
    title: 'With or Without Driver Options',
    text: 'Choose driver-operated rentals or self-drive arrangements for your company’s licensed drivers.',
  },
];

const INDUSTRIES = [
  {
    name: 'Food Businesses',
    icon: Store,
    desc: 'Fresh food wholesalers, grocers, and retail suppliers operating across Abu Dhabi.',
  },
  {
    name: 'Frozen Food Businesses',
    icon: Snowflake,
    desc: 'Frozen meat, seafood, ice cream, and cold-storage distribution routes.',
  },
  {
    name: 'Restaurants & Catering',
    icon: Utensils,
    desc: 'Central kitchens, hospitality venues, and event catering supply transport.',
  },
  {
    name: 'Commercial Businesses',
    icon: Building2,
    desc: 'Retail stock, FMCG distributors, and industrial freight across Abu Dhabi.',
  },
  {
    name: 'Pharmaceutical Businesses',
    icon: HeartPulse,
    desc: 'Dedicated vehicle rentals subject to client-verified transportation and handling capabilities.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What types of commercial vehicles are available in Abu Dhabi?',
    a: 'Marwa Star Transport offers refrigerated box trucks, chiller trucks, freezer trucks, commercial box trucks, pickup trucks, chiller vans, and freezer vans for Abu Dhabi operations.',
  },
  {
    q: 'How does the rental enquiry and booking process work?',
    a: 'Select a vehicle or service, submit your preferred dates, rental duration, driver preference, and Abu Dhabi pickup area via our Request a Quote form. Our team verifies availability before confirming your booking.',
  },
  {
    q: 'Do you offer monthly and long-term truck rentals?',
    a: 'Yes. Businesses in Abu Dhabi can submit enquiries for monthly and long-term commercial truck rentals tailored to their active operational schedules.',
  },
  {
    q: 'What is the difference between chiller and freezer vehicles?',
    a: 'Chiller trucks and vans are used for fresh chilled goods that must stay cool without freezing, while freezer trucks and vans are requested for frozen food and frozen cargo.',
  },
  {
    q: 'Can I request a vehicle with or without a driver?',
    a: 'Yes. Both With Driver and Without Driver options are available when requesting a quotation.',
  },
  {
    q: 'How can I request a quotation quickly?',
    a: 'You can submit the online Request a Quote form, call +971 50 127 9944, or message us directly on WhatsApp.',
  },
];

export function HomePage() {
  const { settings } = useSettings();
  const [vehicles, setVehicles] = useState([]);
  const [loadingFleet, setLoadingFleet] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    let mounted = true;
    api
      .get('/vehicles')
      .then((res) => {
        if (mounted) setVehicles(res.data?.vehicles || []);
      })
      .catch(() => {
        if (mounted) setVehicles([]);
      })
      .finally(() => {
        if (mounted) setLoadingFleet(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const showVideo = !videoFailed && !prefersReducedMotion;
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to enquire about commercial vehicle and refrigerated truck rental in Abu Dhabi.`
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: settings.businessName,
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      telephone: settings.contactNumber,
      email: settings.email,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'AutoRental',
      name: settings.businessName,
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      image: `${siteUrl}/images/hero-truck.webp`,
      description:
        'Commercial vehicle rental, refrigerated box truck rental, chiller and freezer vehicles, and specialized transportation services in Abu Dhabi.',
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
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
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
        title="Commercial Vehicle Rental Abu Dhabi | Refrigerated Trucks"
        description="Marwa Star Transport provides commercial vehicle rental, refrigerated box trucks, chiller and freezer trucks, and specialized transportation in Mussafah, Abu Dhabi."
        keywords="Commercial Vehicle Rental Abu Dhabi, Refrigerated Truck Rental Abu Dhabi, Chiller Truck Rental Abu Dhabi, Freezer Truck Rental Abu Dhabi, Marwa Star Transport"
        structuredData={structuredData}
      />

      {/* SECTION 1: HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#10151D] pt-[68px] sm:pt-20">
        <div className="absolute inset-0">
          {showVideo ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/hero-truck.webp"
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover object-center"
            >
              <source src="/videos/hero-truck.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src="/images/hero-truck.webp"
              alt="White Isuzu commercial refrigerated box truck in Abu Dhabi"
              width="1344"
              height="756"
              className="h-full w-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-[#10151D]/35 sm:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10151D]/82 via-[#10151D]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10151D]/88 via-transparent to-[#10151D]/35" />
        </div>

        <div className="container-fleet relative z-10 pb-16 pt-6 sm:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-sm border-l-2 border-[#D5A64A] bg-[#10151D]/70 px-3 py-1 backdrop-blur-sm sm:pl-3.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A] sm:text-[11px] sm:tracking-[0.24em]">
                Mussafah Industrial Area · Abu Dhabi
              </span>
            </div>

            <h1 className="mt-4 font-display text-[1.55rem] font-bold leading-[1.14] tracking-tight text-[#F4F4F0] drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)] min-[375px]:text-[1.75rem] sm:mt-6 sm:text-5xl lg:text-[3.35rem]">
              Commercial Vehicle &amp;{' '}
              <span className="text-[#D5A64A]">Refrigerated Truck Rental in Abu Dhabi</span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#F4F4F0]/92 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:mt-6 sm:text-lg">
              Reliable commercial vehicle rental and specialized transportation solutions for
              businesses in Abu Dhabi.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/fleet" className="btn-primary w-full py-3 sm:w-auto sm:py-3.5">
                Explore Our Fleet
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/request-quote" className="btn-secondary w-full py-3 sm:w-auto sm:py-3.5">
                Request a Quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full py-3 sm:w-auto sm:py-3.5"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>

        <a
          href="#about-company"
          aria-label="Scroll to company introduction"
          className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.24em] text-[#A7ADB7] transition-colors hover:text-[#D5A64A] sm:bottom-7 sm:gap-2"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#D5A64A]" />
        </a>
      </section>

      {/* SECTION 2: ABOUT THE COMPANY */}
      <section
        id="about-company"
        className="border-y border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20"
      >
        <div className="container-fleet grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
              <img
                src="/images/services/refrigerated-truck-abu-dhabi.jpg"
                alt="Marwa Star Transport white Isuzu refrigerated box truck in Abu Dhabi"
                width="1200"
                height="900"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              About Marwa Star Transport
            </span>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0] sm:text-4xl">
              Commercial Vehicle &amp; Cold-Chain Transport in Abu Dhabi
            </h2>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              {settings.aboutSummary}
            </p>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              Our fleet includes refrigerated box trucks, chiller trucks, freezer trucks, commercial
              box trucks, pickup trucks, chiller vans, and freezer vans—supporting businesses in
              Mussafah Industrial Area and across Abu Dhabi.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/about" className="btn-primary w-full sm:w-auto">
                About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/truck-rental-abu-dhabi" className="btn-secondary w-full sm:w-auto">
                Truck Rental Abu Dhabi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR FLEET */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-fleet">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Commercial Fleet Categories
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                Our Fleet in Abu Dhabi
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:mt-3">
                Explore our available vehicle categories and live fleet catalogue synced directly
                from our operations database.
              </p>
            </div>
            <Link to="/fleet" className="btn-secondary w-full shrink-0 sm:w-auto">
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 7 Fleet Categories */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={cat.to}
                className="group flex flex-col justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 transition-colors hover:border-[#D5A64A]/45"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F4F4F0] group-hover:text-[#D5A64A]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A7ADB7]">{cat.detail}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5A64A]">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* Live Vehicle Cards */}
          <div className="mt-10 sm:mt-12">
            {loadingFleet ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-[420px] animate-pulse rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] sm:h-[460px]"
                  />
                ))}
              </div>
            ) : vehicles.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {vehicles.slice(0, 6).map((vehicle) => (
                  <VehicleCard key={vehicle._id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-8 text-center">
                <p className="text-sm text-[#A7ADB7]">
                  Contact our Abu Dhabi operations desk for current fleet availability.
                </p>
                <Link to="/request-quote" className="btn-primary mt-5">
                  Request a Quote
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SERVICES */}
      <section className="border-y border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20 lg:py-24">
        <div className="container-fleet">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Specialized Solutions
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                Our Abu Dhabi Rental &amp; Transport Services
              </h2>
            </div>
            <Link to="/services" className="btn-secondary w-full shrink-0 sm:w-auto">
              All Services Overview
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 transition-colors hover:border-[#D5A64A]/45"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                    {service.heroBadge}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F4F4F0] group-hover:text-[#D5A64A]">
                    <Link to={`/${service.slug}`}>{service.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#F4F4F0]/10 pt-4">
                  <Link
                    to={`/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5A64A] hover:underline"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/request-quote"
                    className="text-xs font-medium uppercase tracking-[0.14em] text-[#A7ADB7] hover:text-[#F4F4F0]"
                  >
                    Request Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Operational Advantage
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
              Why Businesses Choose {settings.businessName}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 transition-colors hover:border-[#D5A64A]/40 sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#D5A64A]/30 bg-[#10151D] text-[#D5A64A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F0] sm:mt-5">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7] sm:mt-2.5">{item.text}</p>
                </div>
              );
            })}
            <div className="flex flex-col justify-between rounded-sm border border-[#D5A64A]/30 bg-[#191F29] p-5 sm:p-7">
              <div>
                <ShieldCheck className="h-6 w-6 text-[#D5A64A]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F0] sm:mt-5">
                  Direct Abu Dhabi Quotations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7] sm:mt-2.5">
                  Speak directly with our Mussafah operations desk for clear availability checks and
                  tailored commercial quotes.
                </p>
              </div>
              <Link
                to="/request-quote"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D5A64A] hover:underline sm:mt-6"
              >
                Request Custom Quote
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: RENTAL SOLUTIONS */}
      <section className="border-y border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20">
        <div className="container-fleet">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Rental Solutions
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                Monthly &amp; Long-Term Rental Options
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                Alongside daily and weekly enquiries, Marwa Star Transport supports monthly and
                long-term commercial vehicle rentals in Abu Dhabi so businesses can align transport
                capacity with active contracts without purchasing vehicles outright.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/monthly-truck-rental-abu-dhabi" className="btn-primary w-full sm:w-auto">
                  Monthly Truck Rental
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/solutions" className="btn-secondary w-full sm:w-auto">
                  Explore Rental Solutions
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                  Recurring Operations
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F4F0]">
                  Monthly Rentals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
                  Practical for restaurants, central kitchens, food wholesalers, and commercial
                  businesses needing predictable monthly transport in Abu Dhabi.
                </p>
              </div>
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                  Extended Projects
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F4F0]">
                  Long-Term Business Rentals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
                  Dedicated commercial vehicle enquiries for multi-month Abu Dhabi supply routes,
                  configurable with or without a driver.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INDUSTRIES WE SERVE */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Abu Dhabi Commercial Sectors
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
              Industries We Serve in Abu Dhabi
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="flex items-start gap-4 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/85 p-5 transition-colors hover:border-[#D5A64A]/40 sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#10151D] text-[#D5A64A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F4F4F0]">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A7ADB7]">{industry.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Common Questions
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-3xl">
              Abu Dhabi Commercial Vehicle Rental FAQ
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 sm:gap-6">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F4F0]">{item.q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA & ABU DHABI LOCATION */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#191F29] py-14 sm:py-20">
        <div className="container-fleet space-y-10">
          {settings.mapEmbedUrl && (
            <div className="grid gap-6 overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                  Abu Dhabi Location
                </span>
                <h2 className="font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                  Mussafah Operations Base
                </h2>
                <p className="text-sm leading-relaxed text-[#A7ADB7]">{settings.address}</p>
                <div className="space-y-2 border-t border-[#F4F4F0]/10 pt-4 text-sm">
                  <p className="text-[#F4F4F0]">
                    <span className="text-[#A7ADB7]">Phone / WhatsApp: </span>
                    <a
                      href={`tel:${String(settings.contactNumber || '').replace(/\s+/g, '')}`}
                      className="font-medium text-[#D5A64A] hover:underline"
                    >
                      {settings.contactNumber}
                    </a>
                  </p>
                  {settings.email && (
                    <p className="break-all text-[#F4F4F0]">
                      <span className="text-[#A7ADB7]">Email: </span>
                      <a href={`mailto:${settings.email}`} className="hover:text-[#D5A64A]">
                        {settings.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] sm:aspect-[16/9]">
                  <iframe
                    src={settings.mapEmbedUrl}
                    title={`${settings.businessName} Abu Dhabi Location Map`}
                    className="h-full w-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-[#D5A64A]/35 bg-[#10151D] p-6 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Abu Dhabi Commercial Dispatch
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                Looking for Commercial Vehicle Rental in Abu Dhabi?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                Contact our Mussafah team or submit an online rental enquiry for refrigerated,
                chiller, freezer, or commercial box trucks in Abu Dhabi.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link to="/contact" className="btn-secondary w-full sm:w-auto">
                Contact Us
              </Link>
              <Link to="/request-quote" className="btn-primary w-full sm:w-auto">
                Request a Quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
