import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Images,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import api, { resolveAssetUrl } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

const CATEGORIES = [
  'all',
  'Vehicles',
  'Refrigerated Fleet',
  'Operations',
  'Business & Facilities',
];

export function GalleryPage() {
  const { settings } = useSettings();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');

    api
      .get('/gallery')
      .then((res) => {
        if (mounted) setItems(res.data?.items || []);
      })
      .catch(() => {
        if (mounted) setError('Unable to load gallery photos right now. Please try again.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;
  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="Fleet & Business Gallery | Refrigerated Trucks Abu Dhabi"
        description={`Explore photos of ${settings.businessName}'s commercial refrigerated box trucks, cargo interiors, and Abu Dhabi fleet operations.`}
        keywords="Marwa Star Transport gallery, Isuzu refrigerated truck photos Abu Dhabi, chiller truck interior, commercial fleet Mussafah"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${siteUrl}/gallery` },
          ],
        }}
      />

      {/* Header */}
      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-10 pt-24 sm:pb-14 sm:pt-32">
        <div className="container-fleet">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Visual Showcase · UAE
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Fleet &amp; Operations Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Inside our refrigerated commercial vehicles, insulated cargo bays, and day-to-day UAE
            transport operations.
          </p>
        </div>
      </section>

      {/* Filters & Photo Grid */}
      <section className="py-10 sm:py-16">
        <div className="container-fleet">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F4F0]/10 pb-6">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#D5A64A] text-[#10151D]'
                      : 'border border-[#F4F4F0]/12 bg-[#191F29] text-[#A7ADB7] hover:border-[#D5A64A]/45 hover:text-[#F4F4F0]'
                  }`}
                >
                  {cat === 'all' ? 'All Photos' : cat}
                </button>
              ))}
            </div>
            <span className="text-xs uppercase tracking-[0.16em] text-[#A7ADB7]">
              {filteredItems.length} {filteredItems.length === 1 ? 'Photo' : 'Photos'}
            </span>
          </div>

          <div className="mt-8 sm:mt-10">
            {error ? (
              <div className="flex items-center gap-3 rounded-sm border border-rose-500/40 bg-rose-500/10 p-6 text-sm text-rose-200">
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
                {error}
              </div>
            ) : loading ? (
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="aspect-[4/3] animate-pulse rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]"
                  />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-10 text-center sm:p-14">
                <Images className="mx-auto h-9 w-9 text-[#D5A64A]" />
                <p className="mt-4 font-display text-lg font-semibold text-[#F4F4F0]">
                  No photos in this category yet
                </p>
                <p className="mt-2 text-sm text-[#A7ADB7]">
                  Select another category or view our active refrigerated truck fleet.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="btn-secondary mt-6"
                >
                  Show All Photos
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {filteredItems.map((item, idx) => (
                  <motion.article
                    key={item._id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                    className="group flex flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] transition-all duration-300 hover:border-[#D5A64A]/45 hover:shadow-panel"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`View ${item.title} in full size`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#10151D] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5A64A]"
                    >
                      <img
                        src={resolveAssetUrl(item.imageUrl)}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10151D]/85 via-transparent to-transparent" />
                      <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                        <span className="rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A] backdrop-blur-sm">
                          {item.category}
                        </span>
                      </div>
                      <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-sm border border-[#F4F4F0]/20 bg-[#10151D]/75 text-[#F4F4F0] opacity-85 transition-all group-hover:border-[#D5A64A] group-hover:text-[#D5A64A]">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h2 className="font-display text-base font-semibold text-[#F4F4F0] transition-colors group-hover:text-[#D5A64A] sm:text-lg">
                          {item.title}
                        </h2>
                        {item.caption && (
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A7ADB7]">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* CTA Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-[#D5A64A]/35 bg-[#191F29] p-6 sm:mt-20 sm:flex-row sm:items-center sm:p-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                Ready to Book
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F4F4F0] sm:text-2xl">
                Need a Refrigerated Commercial Truck in Abu Dhabi?
              </h2>
              <p className="mt-1.5 text-sm text-[#A7ADB7]">
                Refrigerated box trucks, chiller and freezer vehicles, and commercial trucks in Abu Dhabi.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/fleet" className="btn-secondary w-full sm:w-auto">
                Explore Our Fleet
              </Link>
              <Link to="/request-quote" className="btn-primary w-full sm:w-auto">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090C11]/95 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/15 bg-[#10151D] shadow-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F4F4F0]/10 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 rounded-sm border border-[#D5A64A]/40 bg-[#191F29] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A]">
                  {activePhoto.category}
                </span>
                <span className="font-mono text-xs text-[#A7ADB7]">
                  {lightboxIdx + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F4F4F0]/15 text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#090C11]">
              <img
                src={resolveAssetUrl(activePhoto.imageUrl)}
                alt={activePhoto.title}
                className="max-h-[65dvh] w-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F4F4F0]/20 bg-[#10151D]/85 text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F4F4F0]/20 bg-[#10151D]/85 text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#F4F4F0]/10 bg-[#191F29] px-4 py-4 sm:px-6">
              <h3 className="font-display text-base font-semibold text-[#F4F4F0] sm:text-lg">
                {activePhoto.title}
              </h3>
              {activePhoto.caption && (
                <p className="mt-1 text-xs leading-relaxed text-[#A7ADB7] sm:text-sm">
                  {activePhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GalleryPage;
