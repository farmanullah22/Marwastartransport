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
  ChefHat,
  Truck,
  PackageCheck,
  Building2,
} from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import VehicleCard from '../components/VehicleCard';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Truck,
    title: 'Reliable Commercial Vehicles',
    text: 'Purpose-built commercial box trucks maintained for dependable UAE urban and inter-emirate routes.',
  },
  {
    icon: Clock,
    title: 'Flexible Rental Durations',
    text: 'Tailored daily, weekly, monthly, and long-term rental structures aligned with operational demand.',
  },
  {
    icon: Snowflake,
    title: 'Refrigerated Transportation',
    text: 'Insulated cargo boxes with roof-mounted cooling units built for temperature-sensitive shipments.',
  },
  {
    icon: FileCheck2,
    title: 'Simple Rental Enquiries',
    text: 'Direct online request submission and responsive WhatsApp coordination without unnecessary friction.',
  },
  {
    icon: Briefcase,
    title: 'Business-Focused Solutions',
    text: 'Structured for commercial food operators, distributors, SMEs, and individual transport requirements.',
  },
];

const RENTAL_SOLUTIONS = [
  {
    id: 'daily',
    tag: 'Short-Term Dispatch',
    title: 'Daily Rentals',
    description:
      'Ideal for urgent deliveries, overflow cold-chain routes, single-day events, and ad-hoc commercial logistics across the UAE.',
  },
  {
    id: 'weekly',
    tag: 'Campaign & Peak Coverage',
    title: 'Weekly Rentals',
    description:
      'Built for seasonal surges, temporary fleet replacement, or short-horizon commercial distribution schedules.',
  },
  {
    id: 'monthly',
    tag: 'Core Business Operations',
    title: 'Monthly Rentals',
    description:
      'Consistent refrigerated capacity for restaurants, catering kitchens, grocery chains, and active food suppliers.',
  },
  {
    id: 'long-term',
    tag: 'Enterprise Continuity',
    title: 'Long-Term Business Rentals',
    description:
      'Dedicated commercial vehicle arrangements for companies seeking predictable fleet availability without capital outlay.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Explore Our Fleet',
    detail: 'Review available refrigerated box trucks, cargo specifications, and rental options.',
  },
  {
    step: '02',
    title: 'Select Your Vehicle',
    detail: 'Choose the commercial unit suited to your payload, temperature, and route needs.',
  },
  {
    step: '03',
    title: 'Submit Rental Request',
    detail: 'Complete the booking enquiry with preferred dates, duration, and driver preference.',
  },
  {
    step: '04',
    title: 'Confirm Your Booking',
    detail: 'Our operations desk verifies schedule availability and finalizes your handover.',
  },
];

const INDUSTRIES = [
  { name: 'Food & Beverage', icon: Utensils, desc: 'Chilled and frozen ingredient supply lines.' },
  { name: 'Supermarkets', icon: Store, desc: 'Scheduled replenishment for retail outlets.' },
  { name: 'Restaurants', icon: Building2, desc: 'Central kitchen to branch temperature control.' },
  { name: 'Catering', icon: ChefHat, desc: 'Event and hospitality cold-chain transport.' },
  { name: 'Logistics', icon: Truck, desc: 'Commercial last-mile and inter-emirate freight.' },
  { name: 'Distribution', icon: PackageCheck, desc: 'Wholesale cold storage delivery corridors.' },
];

const FAQ_ITEMS = [
  {
    q: 'What refrigerated truck capacities does Marwa Star Transport offer in the UAE?',
    a: 'We offer 1–10 ton commercial vehicle and refrigerated box truck options, including Isuzu refrigerated box trucks suited for chilled and frozen distribution.',
  },
  {
    q: 'Which Emirates do you cover for commercial truck rentals?',
    a: 'We provide UAE-wide service coverage across Abu Dhabi (Mussafah), Dubai, Sharjah, Ajman, and inter-emirate commercial delivery corridors.',
  },
  {
    q: 'Can I rent a refrigerated truck with or without a driver?',
    a: 'Yes. You can submit a rental enquiry for either With Driver or Without Driver (for qualified commercial drivers) across daily, weekly, monthly, or long-term terms.',
  },
  {
    q: 'Is support available outside standard daytime hours?',
    a: 'Yes. We provide 24/7 transport support for commercial rental enquiries, dispatch coordination, and active UAE fleet operations.',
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

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AutoRental',
      name: settings.businessName,
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      image: `${siteUrl}/images/hero-truck.webp`,
      description:
        'Commercial vehicle and 1–10 ton refrigerated box truck rentals across Abu Dhabi, Dubai, Sharjah, and the UAE with 24/7 transport support.',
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
      areaServed: settings.serviceAreas || ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'UAE'],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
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
        title="Commercial Vehicle & Refrigerated Truck Rentals · UAE"
        description="Marwa Star Transport provides 1–10 ton refrigerated box truck and chiller truck rentals across Abu Dhabi, Dubai, Sharjah & UAE with 24/7 transport support."
        keywords="Marwa Star Transport, refrigerated truck rental UAE, chiller truck rental Abu Dhabi, chiller truck rental Dubai, Isuzu refrigerated truck rental, 1 to 10 ton truck rental UAE, Mussafah refrigerated transport"
        structuredData={structuredData}
      />

      {/* SECTION B: CINEMATIC VIDEO HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#10151D] pt-[68px] sm:pt-20">
        {/* Background Video or Fallback Poster */}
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
              alt="White Isuzu commercial refrigerated box truck in the UAE"
              className="h-full w-full object-cover object-center"
            />
          )}
          {/* Balanced edge scrims: keep video vivid while preserving text legibility */}
          <div className="absolute inset-0 bg-[#10151D]/35 sm:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10151D]/78 via-[#10151D]/38 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10151D]/85 via-transparent to-[#10151D]/35" />
        </div>

        <div className="container-fleet relative z-10 pb-20 pt-6 sm:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-sm border-l-2 border-[#D5A64A] bg-[#10151D]/65 px-3 py-1 backdrop-blur-sm sm:pl-3.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-[11px] sm:tracking-[0.26em]">
                {settings.heroLabel}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[1.6rem] font-bold uppercase leading-[1.12] tracking-tight text-[#F4F4F0] drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)] min-[375px]:text-[1.8rem] sm:mt-6 sm:text-5xl lg:text-6xl">
              {settings.heroHeadingLine1}
              <span className="mt-1 block text-[#D5A64A]">{settings.heroHeadingLine2}</span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#F4F4F0]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:mt-6 sm:text-lg">
              {settings.heroDescription}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:gap-4">
              <Link to="/fleet" className="btn-primary w-full py-3 sm:w-auto sm:py-3.5">
                EXPLORE OUR FLEET
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/request-quote" className="btn-secondary w-full py-3 sm:w-auto sm:py-3.5">
                REQUEST A QUOTE
              </Link>
            </div>

            {/* Key Service Pillars — compact 3-col strip on mobile so entire hero fits cleanly */}
            <div className="glass-panel mt-6 grid grid-cols-3 gap-2 rounded-sm p-3 sm:mt-10 sm:gap-6 sm:p-5">
              <div className="min-w-0 border-l-2 border-[#D5A64A] pl-2 sm:pl-3">
                <p className="font-display text-sm font-bold tracking-wide text-[#F4F4F0] min-[375px]:text-base sm:text-xl">
                  24/7
                </p>
                <p className="mt-0.5 text-[9px] leading-tight uppercase tracking-[0.08em] text-[#A7ADB7] sm:text-[11px] sm:tracking-[0.14em]">
                  Transport Support
                </p>
              </div>
              <div className="min-w-0 border-l-2 border-[#D5A64A] pl-2 sm:pl-3">
                <p className="font-display text-sm font-bold tracking-wide text-[#F4F4F0] min-[375px]:text-base sm:text-xl">
                  1–10 TON
                </p>
                <p className="mt-0.5 text-[9px] leading-tight uppercase tracking-[0.08em] text-[#A7ADB7] sm:text-[11px] sm:tracking-[0.14em]">
                  Fleet Options
                </p>
              </div>
              <div className="min-w-0 border-l-2 border-[#D5A64A] pl-2 sm:pl-3">
                <p className="font-display text-sm font-bold tracking-wide text-[#F4F4F0] min-[375px]:text-base sm:text-xl">
                  UAE-WIDE
                </p>
                <p className="mt-0.5 text-[9px] leading-tight uppercase tracking-[0.08em] text-[#A7ADB7] sm:text-[11px] sm:tracking-[0.14em]">
                  Service Coverage
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <a
          href="#trust-highlights"
          aria-label="Scroll to highlights"
          className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.24em] text-[#A7ADB7] transition-colors hover:text-[#D5A64A] sm:bottom-8 sm:gap-2"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#D5A64A]" />
        </a>
      </section>

      {/* SECTION C: TRUST HIGHLIGHTS */}
      <section
        id="trust-highlights"
        className="border-y border-[#F4F4F0]/10 bg-[#191F29] py-8 sm:py-10"
      >
        <div className="container-fleet grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {(settings.trustHighlights || []).map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col justify-between border-l border-[#D5A64A]/35 pl-4 sm:pl-5"
            >
              <span className="font-mono text-[11px] text-[#D5A64A]">0{idx + 1}</span>
              <h2 className="mt-1.5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#F4F4F0] sm:mt-2">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#A7ADB7] sm:mt-1.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION D: OUR FLEET */}
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container-fleet">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Commercial Fleet
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                Our Refrigerated Fleet
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:mt-3">
                Live commercial vehicle availability synced directly from our fleet catalogue.
                Inspect vehicle specifications or submit a rental enquiry.
              </p>
            </div>
            <Link to="/fleet" className="btn-secondary w-full shrink-0 sm:w-auto">
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-12">
            {loadingFleet ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-[420px] animate-pulse rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] sm:h-[460px]"
                  />
                ))}
              </div>
            ) : vehicles.length === 0 ? (
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-8 text-center sm:p-12">
                <p className="text-sm text-[#A7ADB7]">
                  Fleet vehicles are being updated. Contact our UAE operations desk directly for
                  immediate availability.
                </p>
                <Link to="/request-quote" className="btn-primary mt-6">
                  Request a Quote
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {vehicles.slice(0, 6).map((vehicle) => (
                  <VehicleCard key={vehicle._id} vehicle={vehicle} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION E: WHY CHOOSE US */}
      <section className="border-y border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20 lg:py-28">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Operational Advantage
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
              Why Businesses Choose {settings.businessName}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7] sm:mt-3">
              Designed around commercial cold-chain reliability, straightforward terms, and responsive
              communication across the Emirates.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/85 p-5 transition-colors hover:border-[#D5A64A]/40 sm:p-7"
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
                  Transparent Commercial Quotes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7] sm:mt-2.5">
                  Receive clear availability confirmation and tailored terms matched to your route and
                  schedule.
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

      {/* SECTION F: RENTAL SOLUTIONS */}
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container-fleet">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Rental Structures
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                Flexible Rental Solutions
              </h2>
            </div>
            <Link to="/solutions" className="btn-secondary w-full shrink-0 sm:w-auto">
              Explore Solutions
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {RENTAL_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="flex flex-col justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 transition-all duration-300 hover:border-[#D5A64A]/45 sm:p-7"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                    {sol.tag}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F4F4F0] sm:mt-3">
                    {sol.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7] sm:mt-3">
                    {sol.description}
                  </p>
                </div>
                <Link
                  to="/request-quote"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F4F0] transition-colors hover:text-[#D5A64A] sm:mt-7"
                >
                  Enquire Now
                  <ArrowRight className="h-3.5 w-3.5 text-[#D5A64A]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: HOW IT WORKS */}
      <section className="border-y border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20 lg:py-28">
        <div className="container-fleet">
          <div className="text-left sm:text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Streamlined Process
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
              How Our Rental Process Works
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-7"
              >
                <span className="font-mono text-2xl font-bold text-[#D5A64A]">{item.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F4F4F0] sm:mt-4">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7] sm:mt-2.5">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: INDUSTRIES WE SERVE */}
      <section className="py-14 sm:py-20 lg:py-28">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Commercial Sectors
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
              Industries We Serve Across the UAE
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="flex items-start gap-4 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/75 p-5 transition-colors hover:border-[#D5A64A]/40 sm:p-6"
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

      {/* UAE RENTAL FAQ */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#141A24] py-14 sm:py-20">
        <div className="container-fleet">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
              Common Questions
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-3xl">
              Refrigerated Truck Rental FAQ · UAE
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

      {/* SECTION I: LOCATION & CALL TO ACTION */}
      <section className="border-t border-[#F4F4F0]/10 bg-[#191F29] py-14 sm:py-20">
        <div className="container-fleet space-y-10">
          {settings.mapEmbedUrl && (
            <div className="grid gap-6 overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                  UAE Fleet Location
                </span>
                <h2 className="font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                  Direct Fleet Dispatch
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
                  <p className="break-all text-[#F4F4F0]">
                    <span className="text-[#A7ADB7]">Email: </span>
                    <a href={`mailto:${settings.email}`} className="hover:text-[#D5A64A]">
                      {settings.email}
                    </a>
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] sm:aspect-[16/9]">
                  <iframe
                    src={settings.mapEmbedUrl}
                    title={`${settings.businessName} UAE Location Map`}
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
                Ready for Dispatch
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[#F4F4F0] sm:text-3xl">
                NEED A RELIABLE TRUCK FOR YOUR BUSINESS?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                Find the right commercial vehicle for your transportation requirements.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/fleet" className="btn-primary w-full sm:w-auto">
                Browse Our Fleet
              </Link>
              <Link to="/contact" className="btn-secondary w-full sm:w-auto">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
