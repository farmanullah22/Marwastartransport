import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogData';
import { getServiceBySlug } from '../data/servicesData';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export function BlogPostPage() {
  const { slug } = useParams();
  const { settings } = useSettings();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="container-fleet pb-24 pt-36 text-center">
        <h1 className="font-display text-2xl font-bold text-[#F4F4F0]">Article Not Found</h1>
        <p className="mt-2 text-sm text-[#A7ADB7]">
          The requested article could not be found.
        </p>
        <Link to="/blog" className="btn-primary mt-6">
          Return to Blog
        </Link>
      </div>
    );
  }

  const siteUrl = (settings.siteUrl || 'https://marwastartransport.com').replace(/\/$/, '');
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const relatedServices = (post.relatedServices || [])
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);
  const relatedArticles = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.seoDescription,
      image: post.image.startsWith('http') ? post.image : `${siteUrl}${post.image}`,
      datePublished: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: settings.businessName,
      },
      publisher: {
        '@type': 'Organization',
        name: settings.businessName,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/logo.png`,
        },
      },
      mainEntityOfPage: articleUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={post.seoTitle}
        description={post.seoDescription}
        image={post.image}
        type="article"
        structuredData={structuredData}
      />

      <article className="pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="container-fleet max-w-4xl">
          <Breadcrumbs
            items={[
              { label: 'Blog', to: '/blog' },
              { label: post.category },
            ]}
          />

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A7ADB7]">
            <span className="rounded-sm border border-[#D5A64A]/40 bg-[#191F29] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#D5A64A]" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D5A64A]" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#F4F4F0] sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A7ADB7]">{post.excerpt}</p>

          <div className="mt-8 overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]">
            <img
              src={post.image}
              alt={post.imageAlt}
              width="1200"
              height="675"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#F4F4F0]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Internal Links to Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-12 rounded-sm border border-[#D5A64A]/35 bg-[#191F29] p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-[#F4F4F0]">
                Relevant Abu Dhabi Services
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/${srv.slug}`}
                    className="flex items-center justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-3.5 text-xs font-medium text-[#F4F4F0] transition-colors hover:border-[#D5A64A] hover:text-[#D5A64A]"
                  >
                    <span>{srv.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-14 border-t border-[#F4F4F0]/10 pt-10">
              <h2 className="font-display text-xl font-bold text-[#F4F4F0]">Related Articles</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 transition-colors hover:border-[#D5A64A]/45"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A]">
                      {rel.category} · {rel.publishedAt}
                    </span>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#F4F4F0]">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A7ADB7] hover:text-[#D5A64A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Articles
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

export default BlogPostPage;
