import React from 'react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export function PrivacyPolicyPage() {
  const { settings } = useSettings();

  return (
    <>
      <SEO title="Privacy Policy" description={`Privacy Policy for ${settings.businessName}.`} />
      <section className="pb-24 pt-32">
        <div className="container-fleet max-w-4xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Legal &amp; Compliance
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-4xl">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-6 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-7 text-sm leading-relaxed text-[#A7ADB7] sm:p-10">
            <p>
              {settings.businessName} respects your privacy and handles personal and business
              information collected through rental enquiries and contact forms responsibly.
            </p>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a rental enquiry or contact request, we collect your name, email
                address, phone number, optional company name, pickup location, and rental schedule
                preferences.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                2. How We Use Information
              </h2>
              <p className="mt-2">
                Collected information is used solely to verify vehicle availability, respond to
                rental quotes, coordinate vehicle handovers, and maintain customer booking records.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                3. Data Contact
              </h2>
              <p className="mt-2">
                For questions or removal requests regarding your contact records, please email{' '}
                <a href={`mailto:${settings.email}`} className="text-[#D5A64A] hover:underline">
                  {settings.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PrivacyPolicyPage;
