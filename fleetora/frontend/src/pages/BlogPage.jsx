import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function BlogPage() {
  const { settings } = useSettings();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const posts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');

  return (
    <>
      <SEO
        title="Fleet & Cold-Chain Logistics Blog | Abu Dhabi"
        description="Practical guides on commercial vehicle rental, refrigerated box trucks, chiller vans, and cold-chain transportation in Abu Dhabi."
        keywords="Abu Dhabi commercial truck rental blog, refrigerated logistics guide Abu Dhabi, monthly truck rental tips"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
          ],
        }}
      />

      <section className="border-b border-[#F4F4F0]/10 bg-[#141A24] pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="container-fleet">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A64A]">
            Insights &amp; Fleet Guides · Abu Dhabi
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#F4F4F0] sm:text-5xl">
            Commercial Transport &amp; Cold-Chain Blog
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
            Practical information on choosing refrigerated trucks, chiller and freezer vehicles, and
            structuring commercial vehicle rentals in Abu Dhabi.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-fleet">
          <div className="flex flex-wrap gap-2 border-b border-[#F4F4F0]/10 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D5A64A] text-[#10151D]'
                    : 'border border-[#F4F4F0]/12 bg-[#191F29] text-[#A7ADB7] hover:text-[#F4F4F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] transition-colors hover:border-[#D5A64A]/45"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="relative aspect-[16/9] overflow-hidden bg-[#10151D]"
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width="1200"
                    height="675"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A]">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#A7ADB7]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#D5A64A]" />
                        {post.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#D5A64A]" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-[#F4F4F0] transition-colors group-hover:text-[#D5A64A]">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7]">{post.excerpt}</p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D5A64A] hover:underline"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogPage;
