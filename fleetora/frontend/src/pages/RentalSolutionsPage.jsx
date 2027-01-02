import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Building2, UserCheck, Shield } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

const SOLUTIONS = [
  {
    id: 'daily',
    badge: 'Short-Term Dispatch',
    title: 'Daily Rentals',
    summary:
      'Designed for immediate, single-day, or multi-day commercial deliveries when your business needs rapid refrigerated truck capacity.',
    points: [
      'Suitable for urgent cold-chain shipments and peak-day overflow',
      'Available with or without an experienced commercial driver',
      'Fast booking enquiry verification for UAE pickup locations',
    ],
  },
  {
    id: 'weekly',
    badge: 'Flexible Coverage',
    title: 'Weekly Rentals',
    summary:
      'Built for catering engagements, seasonal retail promotions, or temporary fleet replacement while your own trucks undergo maintenance.',
    points: [
      'Predictable week-by-week commercial operating continuity',
      'Adaptable extensions if project timelines shift',
      'Reliable temperature-controlled box performance',
    ],
  },
  {
    id: 'monthly',
    badge: 'Operational Stability',
    title: 'Monthly Rentals',
    summary:
      'Tailored for restaurants, supermarkets, and food distributors requiring dependable refrigerated distribution every month.',
    points: [
      'Dedicated commercial box truck capacity for recurring delivery routes',
      'Simplified monthly rental coordination without ownership overhead',
      'Configurable driver or self-drive business arrangements',
    ],
  },
  {
    id: 'long-term',
    badge: 'Enterprise Fleet',
    title: 'Long-Term Business Rentals',
    summary:
      'Structured fleet arrangements for Abu Dhabi food operators, distributors, and commercial businesses expanding across Mussafah and Abu Dhabi.',
    points: [
      'Consistent vehicle allocation aligned to multi-month Abu Dhabi operations',
      'Supports commercial distribution without capital vehicle lock-up',
      'Direct operations desk support for ongoing fleet coordination',
    ],
  },
];

export function RentalSolutionsPage() {
  const { settings } = useSettings();
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="Rental Solutions | Daily, Weekly, Monthly & Long-Term Abu Dhabi"
        description="Daily, weekly, monthly, and long-term commercial refrigerated truck rental solutions in Abu Dhabi from Mussafah Industrial Area."
        keywords="daily refrigerated truck rental Abu Dhabi, monthly chiller truck lease Abu Dhabi, long term commercial truck rental Mussafah"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Rental Solutions', item: `${siteUrl}/solutions` },
          ],
        }}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Rental Solutions' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Commercial Terms · Abu Dhabi
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Rental Solutions Built for Commerce
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Whether you are covering a one-day delivery window or establishing ongoing cold-chain
            distribution across the Emirates, select a rental term tailored to your schedule.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-fleet space-y-8">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.id}
              id={sol.id}
              className="scroll-mt-28 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-7 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                    {sol.badge}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                    {sol.summary}
                  </p>
                </div>
                <div className="space-y-3 border-t border-[#F4F4F0]/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  {sol.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-3 text-sm text-[#F4F4F0]/90">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D5A64A]" />
                      <span>{pt}</span>
                    </div>
                  ))}
                  <div className="pt-3">
                    <Link to="/request-quote" className="btn-primary">
                      Request {sol.title} Quote
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Driver Preferences */}
        <div className="container-fleet mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#141A24] p-7">
            <UserCheck className="h-6 w-6 text-[#D5A64A]" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F0]">
              With or Without Driver
            </h3>
            <p className="mt-2 text-sm text-[#A7ADB7]">
              Choose self-drive operation for your licensed commercial drivers, or request a
              chauffeur-operated arrangement.
            </p>
          </div>
          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#141A24] p-7">
            <Calendar className="h-6 w-6 text-[#D5A64A]" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F0]">
              Schedule Verification
            </h3>
            <p className="mt-2 text-sm text-[#A7ADB7]">
              Every rental request is checked against confirmed fleet schedules to guarantee clean
              vehicle allocation.
            </p>
          </div>
          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#141A24] p-7">
            <Building2 className="h-6 w-6 text-[#D5A64A]" />
            <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F0]">
              Businesses &amp; Individuals
            </h3>
            <p className="mt-2 text-sm text-[#A7ADB7]">
              Serving UAE corporate supply chains, SMEs, event caterers, and qualifying individual
              transport requirements.
            </p>
          </div>
        </div>

        <div className="container-fleet mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-[#D5A64A]/35 bg-[#191F29] p-8 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <Clock className="mt-1 h-6 w-6 shrink-0 text-[#D5A64A]" />
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F4F0]">
                Need Custom Commercial Terms?
              </h3>
              <p className="mt-1 text-sm text-[#A7ADB7]">
                Tell us your pickup location, duration, and cargo temperature needs for a tailored
                quote.
              </p>
            </div>
          </div>
          <Link to="/request-quote" className="btn-primary shrink-0">
            <Shield className="h-4 w-4" />
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}

export default RentalSolutionsPage;
