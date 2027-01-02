import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import BookingForm from '../components/BookingForm';

export function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const preselectedVehicleId = searchParams.get('vehicle') || '';
  const { settings } = useSettings();

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a quote for a refrigerated commercial truck rental.`
  );

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="Request a Rental Quote | Abu Dhabi Commercial Fleet"
        description="Submit a commercial vehicle or refrigerated truck rental enquiry in Abu Dhabi. Choose your vehicle, dates, rental duration, and driver preference."
        keywords="refrigerated truck quote Abu Dhabi, rent chiller truck Mussafah, commercial truck booking Abu Dhabi"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Request a Quote', item: `${siteUrl}/request-quote` },
          ],
        }}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-10 pt-24 sm:pb-14 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Request a Quote' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Rental Enquiry System · Abu Dhabi
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Request a Rental Quote
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Submit your vehicle selection, preferred dates, and operational requirements. Our team
            reviews schedule availability before confirming your booking.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-fleet grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingForm preselectedVehicleId={preselectedVehicleId} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-7">
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                Enquiry Review Process
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[#A7ADB7]">
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                  <span>
                    Submissions generate a unique reference and enter our fleet queue as{' '}
                    <strong className="text-[#F4F4F0]">Pending</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D5A64A]" />
                  <span>
                    We verify date availability and refrigerated unit readiness before confirming any
                    booking.
                  </span>
                </li>
              </ul>

              <div className="mt-7 border-t border-[#F4F4F0]/10 pt-6">
                <span className="block text-xs uppercase tracking-[0.16em] text-[#A7ADB7]">
                  Need Immediate Assistance?
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-3 w-full"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                  WhatsApp Direct
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default RequestQuotePage;
