import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { INSIGHTS_POSTS } from '../data/siteData';

export function InsightsPage() {
  usePageSEO({
    title: 'Blog & Insights',
    description:
      'Engineering essays, AI research notes, 3D WebGL design guides, and Cloud FinOps insights from Narola Infotech architects.',
  });

  const categories = ['All', ...new Set(INSIGHTS_POSTS.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = INSIGHTS_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <PageHero
        eyebrow="BLOG / INSIGHTS"
        title="Engineering Perspectives & Research"
        subtitle="Deep technical essays from our AI architects, 3D creative technologists, and cloud reliability leads."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#087CF0] text-white shadow-md'
                      : 'bg-white text-[#061B3A]/75 border border-[#087CF0]/15 hover:border-[#087CF0]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#061B3A]/45 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#087CF0]/20 text-sm text-[#061B3A] focus:outline-none focus:border-[#087CF0]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-12 text-center">
              <p className="text-base font-semibold text-[#061B3A]">No articles match your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#087CF0] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  to={`/insights/${post.slug}`}
                  className="group rounded-3xl bg-white border border-[#087CF0]/12 p-7 flex flex-col justify-between hover:border-[#087CF0]/45 hover:shadow-xl transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#087CF0] mb-4">
                      <span>{post.category}</span>
                      <span className="text-[#061B3A]/50">{post.readTime}</span>
                    </div>
                    <h2 className="text-xl font-display font-bold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#061B3A]/70 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#087CF0]/10 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#061B3A]">{post.author.name}</div>
                      <div className="text-[11px] text-[#061B3A]/55">{post.date}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#087CF0]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
