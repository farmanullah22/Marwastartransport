import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake, Truck } from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

const AVAILABILITY_STYLES = {
  Available: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Rented: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  Maintenance: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  Unavailable: 'border-[#A7ADB7]/30 bg-[#A7ADB7]/10 text-[#A7ADB7]',
};

export function VehicleCard({ vehicle }) {
  const mainImage = resolveAssetUrl(vehicle.images?.[0]?.url);
  const pricing = vehicle.rentalPricing;
  const hasConfiguredPrice =
    pricing?.showPricing && (pricing?.daily || pricing?.weekly || pricing?.monthly);

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] transition-all duration-300 hover:border-[#D5A64A]/45 hover:shadow-panel">
      <Link to={`/fleet/${vehicle.slug || vehicle._id}`} className="relative aspect-[4/3] overflow-hidden bg-[#10151D]">
        <img
          src={mainImage}
          alt={vehicle.images?.[0]?.alt || vehicle.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10151D]/80 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm ${
              AVAILABILITY_STYLES[vehicle.availability] || AVAILABILITY_STYLES.Available
            }`}
          >
            {vehicle.availability}
          </span>
          {vehicle.isSampleData && (
            <span className="rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#D5A64A]">
              Sample Unit
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.14em] text-[#F4F4F0]/85 sm:bottom-4 sm:text-[11px]">
          <span className="truncate">{vehicle.category}</span>
          <span className="shrink-0">{vehicle.brand}</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold text-[#F4F4F0] transition-colors group-hover:text-[#D5A64A] sm:text-xl">
          <Link to={`/fleet/${vehicle.slug || vehicle._id}`}>{vehicle.name}</Link>
        </h3>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#A7ADB7]">
          {vehicle.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-y border-[#F4F4F0]/10 py-4 text-xs min-[360px]:grid-cols-2 min-[360px]:gap-3">
          <div className="flex items-center gap-2 text-[#A7ADB7]">
            <Snowflake className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" />
            <span className="truncate">{vehicle.specifications?.temperatureRange || 'Refrigerated'}</span>
          </div>
          <div className="flex items-center gap-2 text-[#A7ADB7]">
            <Truck className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" />
            <span className="truncate">{vehicle.specifications?.loadCapacity || 'Commercial'}</span>
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
              Rental Rate
            </span>
            {hasConfiguredPrice ? (
              <p className="mt-0.5 font-display text-base font-semibold text-[#F4F4F0]">
                {pricing.currency || 'AED'}{' '}
                {(pricing.daily || pricing.weekly || pricing.monthly).toLocaleString()}
                <span className="ml-1 text-xs font-normal text-[#A7ADB7]">
                  / {pricing.daily ? 'day' : pricing.weekly ? 'week' : 'month'}
                </span>
              </p>
            ) : (
              <p className="mt-0.5 text-sm font-medium text-[#D5A64A]">Quote Upon Request</p>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 min-[380px]:gap-3">
          <Link
            to={`/fleet/${vehicle.slug || vehicle._id}`}
            className="btn-secondary px-3 py-2.5 text-[11px]"
          >
            View Details
          </Link>
          <Link
            to={`/request-quote?vehicle=${vehicle._id}`}
            className="btn-primary px-3 py-2.5 text-[11px]"
          >
            Request Rental
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default VehicleCard;
