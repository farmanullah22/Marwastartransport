import React from 'react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export function TermsPage() {
  const { settings } = useSettings();

  return (
    <>
      <SEO
        title="Terms and Conditions"
        description={`Commercial vehicle rental terms and conditions for ${settings.businessName} in the UAE.`}
      />
      <section className="pb-24 pt-32">
        <div className="container-fleet max-w-4xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Rental Agreement Terms
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <div className="mt-8 space-y-6 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-7 text-sm leading-relaxed text-[#A7ADB7] sm:p-10">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                1. Rental Enquiries &amp; Confirmation
              </h2>
              <p className="mt-2">
                Submitting an online rental request through {settings.businessName} creates a pending
                enquiry. A booking is only valid once confirmed by our fleet administration team
                after schedule verification and documentation review.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                2. Driver Licensing &amp; UAE Compliance
              </h2>
              <p className="mt-2">
                Self-drive commercial truck rentals require valid UAE commercial driving credentials,
                identification, and trade documentation where applicable. Vehicles must be operated
                strictly in accordance with UAE traffic and cold-chain transport regulations.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                3. Vehicle Care &amp; Refrigeration Operation
              </h2>
              <p className="mt-2">
                Renters are responsible for operating refrigerated cargo units within approved
                operating parameters and returning commercial vehicles in clean, undamaged condition.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                4. Inquiries &amp; Modifications
              </h2>
              <p className="mt-2">
                Schedule changes or cancellations should be communicated promptly via{' '}
                <a href={`mailto:${settings.email}`} className="text-[#D5A64A] hover:underline">
                  {settings.email}
                </a>{' '}
                or our UAE operations phone line.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TermsPage;
