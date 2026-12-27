import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Snowflake,
  Truck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import api, { resolveAssetUrl } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { buildRentalWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import SEO from '../components/SEO';
import VehicleCard from '../components/VehicleCard';
import BookingForm from '../components/BookingForm';

export function VehicleDetailsPage() {
  const { id } = useParams();
  const { settings } = useSettings();
  const [vehicle, setVehicle] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');
    setActiveImgIdx(0);

    api
      .get(`/vehicles/${id}`)
      .then((res) => {
        if (!mounted) return;
        setVehicle(res.data?.vehicle || null);
        setRelated(res.data?.relatedVehicles || []);
      })
      .catch((err) => {
        if (mounted) {
          setError(err.response?.data?.message || 'Vehicle could not be loaded.');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container-fleet pb-24 pt-32">
        <div className="h-[520px] animate-pulse rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]" />
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="container-fleet pb-24 pt-36 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-[#D5A64A]" />
        <h1 className="mt-4 font-display text-2xl font-bold text-[#F4F4F0]">
          Vehicle Not Available
        </h1>
        <p className="mt-2 text-sm text-[#A7ADB7]">{error}</p>
        <Link to="/fleet" className="btn-primary mt-6">
          Return to Fleet Catalogue
        </Link>
      </div>
    );
  }

  const images =
    vehicle.images?.length > 0
      ? vehicle.images
      : [{ url: '/images/isuzu-front.webp', alt: vehicle.name }];
  const activeImage = resolveAssetUrl(images[activeImgIdx]?.url);

  const specRows = [
    { label: 'Brand', value: vehicle.brand },
    { label: 'Model', value: vehicle.model },
    { label: 'Year', value: vehicle.year || 'Configurable' },
    { label: 'Category', value: vehicle.category },
    { label: 'Load Capacity', value: vehicle.specifications?.loadCapacity || 'Configurable' },
    { label: 'Cargo Dimensions', value: vehicle.specifications?.cargoDimensions || 'Configurable' },
    {
      label: 'Temperature Range',
      value: vehicle.specifications?.temperatureRange || 'Configurable',
    },
    { label: 'Transmission', value: vehicle.specifications?.transmission || 'Configurable' },
    { label: 'Fuel Type', value: vehicle.specifications?.fuelType || 'Diesel' },
    {
      label: 'Refrigeration Unit',
      value: vehicle.specifications?.refrigerationUnit || 'Roof-mounted unit',
    },
  ];

  const pricing = vehicle.rentalPricing;
  const hasConfiguredPricing =
    pricing?.showPricing && (pricing?.daily || pricing?.weekly || pricing?.monthly);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildRentalWhatsAppMessage({
      vehicleName: vehicle.name,
      rentalDuration: 'Monthly',
      pickupDate: '[Preferred Date]',
      driverPreference: 'Without Driver',
    })
  );

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const vehicleStructuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: vehicle.name,
      description: vehicle.description,
      brand: { '@type': 'Brand', name: vehicle.brand },
      category: vehicle.category,
      image: images.map((img) =>
        img.url.startsWith('http') ? img.url : `${siteUrl}${img.url}`
      ),
      ...(hasConfiguredPricing && pricing.daily
        ? {
            offers: {
              '@type': 'Offer',
              priceCurrency: pricing.currency || 'AED',
              price: pricing.daily,
              availability:
                vehicle.availability === 'Available'
                  ? 'https://schema.org/InStock'
                  : 'https://schema.org/OutOfStock',
            },
          }
        : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Our Fleet', item: `${siteUrl}/fleet` },
        {
          '@type': 'ListItem',
          position: 3,
          name: vehicle.name,
          item: `${siteUrl}/fleet/${vehicle.slug || vehicle._id}`,
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`${vehicle.name} Rental · UAE`}
        description={vehicle.description}
        keywords={`${vehicle.name}, ${vehicle.brand} refrigerated truck rental UAE, ${vehicle.category} Abu Dhabi, chiller truck hire Dubai`}
        image={images[0]?.url}
        type="product"
        structuredData={vehicleStructuredData}
      />

      <section className="pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pt-32">
        <div className="container-fleet">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A7ADB7] transition-colors hover:text-[#D5A64A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Our Fleet
          </Link>

          <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
            {/* Gallery */}
            <div className="min-w-0 lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
                <img
                  src={activeImage}
                  alt={images[activeImgIdx]?.alt || vehicle.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2 sm:left-4 sm:top-4">
                  <span className="rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A] sm:px-3 sm:text-[11px]">
                    {vehicle.availability}
                  </span>
                  {vehicle.isSampleData && (
                    <span className="rounded-sm border border-[#F4F4F0]/20 bg-[#10151D]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#F4F4F0] sm:px-3 sm:text-[11px]">
                      Sample Fleet Profile
                    </span>
                  )}
                </div>
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:mt-4 sm:grid-cols-5 sm:gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`aspect-[4/3] overflow-hidden rounded-sm border transition-all ${
                        idx === activeImgIdx
                          ? 'border-[#D5A64A] ring-1 ring-[#D5A64A]'
                          : 'border-[#F4F4F0]/10 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={resolveAssetUrl(img.url)}
                        alt={img.alt || `${vehicle.name} view ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview & Actions */}
            <div className="min-w-0 lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                {vehicle.category}
              </span>
              <h1 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] sm:mt-3 sm:text-4xl">
                {vehicle.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7] sm:mt-4 sm:text-base">
                {vehicle.description}
              </p>

              {/* Rental Options & Pricing */}
              <div className="mt-6 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:mt-7 sm:p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                  Rental Options
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(vehicle.rentalDurations || ['Daily', 'Weekly', 'Monthly', 'Long-Term']).map(
                    (dur) => (
                      <span
                        key={dur}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] px-3 py-1.5 text-xs text-[#F4F4F0]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D5A64A]" />
                        {dur}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-5 border-t border-[#F4F4F0]/10 pt-5">
                  {hasConfiguredPricing ? (
                    <div className="grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
                      {pricing.daily && (
                        <div className="rounded-sm bg-[#10151D] p-3">
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                            Daily
                          </span>
                          <span className="mt-1 block font-display text-base font-bold text-[#F4F4F0]">
                            {pricing.currency} {pricing.daily.toLocaleString()}
                          </span>
                        </div>
                      )}
                      {pricing.weekly && (
                        <div className="rounded-sm bg-[#10151D] p-3">
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                            Weekly
                          </span>
                          <span className="mt-1 block font-display text-base font-bold text-[#F4F4F0]">
                            {pricing.currency} {pricing.weekly.toLocaleString()}
                          </span>
                        </div>
                      )}
                      {pricing.monthly && (
                        <div className="rounded-sm bg-[#10151D] p-3">
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                            Monthly
                          </span>
                          <span className="mt-1 block font-display text-base font-bold text-[#F4F4F0]">
                            {pricing.currency} {pricing.monthly.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.16em] text-[#A7ADB7]">
                        Commercial Rate
                      </span>
                      <span className="text-sm font-semibold text-[#D5A64A]">
                        Configured Upon Enquiry
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#vehicle-enquiry-form" className="btn-primary flex-1">
                  Request This Vehicle
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-[#A7ADB7]">
                <div className="flex items-center gap-2.5 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/60 p-3.5">
                  <Snowflake className="h-4 w-4 text-[#D5A64A]" />
                  <span>Temperature-Controlled Box</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]/60 p-3.5">
                  <Truck className="h-4 w-4 text-[#D5A64A]" />
                  <span>With / Without Driver</span>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="mt-14 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#F4F4F0]">
              Vehicle Specifications
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specRows.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-4"
                >
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                    {spec.label}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-[#F4F4F0]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Booking Enquiry Form */}
          <div id="vehicle-enquiry-form" className="mt-14 scroll-mt-28">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
                Rental Enquiry
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0] sm:text-3xl">
                Request {vehicle.name}
              </h2>
            </div>
            <BookingForm preselectedVehicleId={vehicle._id} />
          </div>

          {/* Related Vehicles */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-[#F4F4F0]/10 pt-14">
              <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Related Vehicles</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <VehicleCard key={item._id} vehicle={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default VehicleDetailsPage;
