import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake, ShieldCheck, Compass } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export function AboutPage() {
  const { settings } = useSettings();

  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${settings.businessName} — 1–10 ton commercial refrigerated box truck rentals with 24/7 transport support across Abu Dhabi, Dubai & the UAE.`}
        keywords="Marwa Star Transport, commercial vehicle rental Abu Dhabi, refrigerated transport Mussafah, UAE cold chain logistics"
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            About {settings.businessName}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Industrial Precision for UAE Cold-Chain Mobility
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            {settings.aboutSummary ||
              `${settings.businessName} provides commercial vehicle and refrigerated box truck rentals engineered for temperature-sensitive operations across the United Arab Emirates.`}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-fleet grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
              <img
                src="/images/isuzu-front.webp"
                alt="White Isuzu refrigerated commercial box truck"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
              Our Focus
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F4F4F0]">
              Dedicated to Commercial &amp; Refrigerated Transport
            </h2>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              Unlike general passenger car rental agencies, {settings.businessName} focuses strictly
              on commercial box trucks and refrigerated transport units—including white Isuzu
              refrigerated box trucks designed for food, retail, catering, and distribution work.
            </p>
            <p className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
              We support restaurants, supermarkets, food distributors, logistics providers, SMEs,
              and individuals who require dependable commercial haulage with flexible daily, weekly,
              monthly, or long-term terms.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <Snowflake className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">24/7</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Transport Support
                </p>
              </div>
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <ShieldCheck className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">1–10 TON</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Fleet Options
                </p>
              </div>
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4">
                <Compass className="h-5 w-5 text-[#D5A64A]" />
                <p className="mt-3 font-display text-sm font-bold text-[#F4F4F0]">UAE-WIDE</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#A7ADB7]">
                  Service Coverage
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/fleet" className="btn-primary">
                Explore Our Fleet
                <ArrowRight className="h-4 w-4" />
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
