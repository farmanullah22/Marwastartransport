import React, { useEffect, useState, useMemo } from 'react';
import { Search, SlidersHorizontal, AlertCircle, RotateCcw } from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import VehicleCard from '../components/VehicleCard';

export function FleetPage() {
  const { settings } = useSettings();
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [duration, setDuration] = useState('all');
  const [availability, setAvailability] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');

    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (category !== 'all') params.set('category', category);
    if (duration !== 'all') params.set('duration', duration);
    if (availability !== 'all') params.set('availability', availability);
    if (sort) params.set('sort', sort);

    const timer = setTimeout(() => {
      api
        .get(`/vehicles?${params.toString()}`)
        .then((res) => {
          if (mounted) setVehicles(res.data?.vehicles || []);
        })
        .catch(() => {
          if (mounted) setError('Unable to load fleet catalogue. Please try again.');
        })
        .finally(() => {
          if (mounted) setLoading(false);
        });
    }, 220);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [search, category, duration, availability, sort]);

  const categories = useMemo(() => {
    const set = new Set(['Refrigerated Commercial Truck']);
    vehicles.forEach((v) => v.category && set.add(v.category));
    return Array.from(set);
  }, [vehicles]);

  function resetFilters() {
    setSearch('');
    setCategory('all');
    setDuration('all');
    setAvailability('all');
    setSort('newest');
  }

  return (
    <>
      <SEO
        title="Our Commercial Fleet | Refrigerated & Box Trucks Abu Dhabi"
        description="Browse Marwa Star Transport's refrigerated commercial box trucks, chiller and freezer units, and commercial vehicles available for rental in Abu Dhabi."
        keywords="commercial truck fleet Abu Dhabi, refrigerated box truck rental, Isuzu chiller truck Abu Dhabi, truck hire Mussafah"
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Our Commercial Fleet in Abu Dhabi',
            url: `${siteUrl}/fleet`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Our Fleet', item: `${siteUrl}/fleet` },
            ],
          },
        ]}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-10 pt-24 sm:pb-14 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Our Fleet' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Fleet Catalogue · Abu Dhabi
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Our Commercial Fleet
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Filter refrigerated commercial trucks by category, rental duration, or live availability.
            All listings reflect current backend inventory.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-16">
        <div className="container-fleet">
          {/* Filter Bar */}
          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                <SlidersHorizontal className="h-4 w-4" />
                Filter &amp; Sort Fleet
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-[#A7ADB7] hover:text-[#D5A64A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#A7ADB7]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search vehicle, brand..."
                  aria-label="Search vehicles"
                  className="input-dark pl-10"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by vehicle type"
                className="input-dark"
              >
                <option value="all">All Vehicle Types</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                aria-label="Filter by rental duration"
                className="input-dark"
              >
                <option value="all">All Durations</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Long-Term">Long-Term</option>
              </select>

              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                aria-label="Filter by availability"
                className="input-dark"
              >
                <option value="all">All Availability</option>
                <option value="Available">Available</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort vehicles"
                className="input-dark"
              >
                <option value="newest">Featured / Newest</option>
                <option value="name_asc">Name (A–Z)</option>
                <option value="name_desc">Name (Z–A)</option>
                <option value="price_asc">Rate (Low to High)</option>
                <option value="price_desc">Rate (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Catalogue Grid */}
          <div className="mt-10">
            {error ? (
              <div className="flex items-center gap-3 rounded-sm border border-rose-500/40 bg-rose-500/10 p-6 text-sm text-rose-200">
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
                {error}
              </div>
            ) : loading ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-[460px] animate-pulse rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]"
                  />
                ))}
              </div>
            ) : vehicles.length === 0 ? (
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-12 text-center">
                <p className="font-display text-lg font-semibold text-[#F4F4F0]">
                  No vehicles matched your filters
                </p>
                <p className="mt-2 text-sm text-[#A7ADB7]">
                  Try clearing your search or adjusting the availability and duration filters.
                </p>
                <button type="button" onClick={resetFilters} className="btn-secondary mt-6">
                  Show All Vehicles
                </button>
              </div>
            ) : (
              <>
                <p className="mb-6 text-xs uppercase tracking-[0.16em] text-[#A7ADB7]">
                  Showing {vehicles.length} {vehicles.length === 1 ? 'vehicle' : 'vehicles'}
                </p>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {vehicles.map((vehicle) => (
                    <VehicleCard key={vehicle._id} vehicle={vehicle} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default FleetPage;
