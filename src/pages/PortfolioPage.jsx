import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { PORTFOLIO_PROJECTS } from '../data/siteData';

export function PortfolioPage() {
  usePageSEO({
    title: 'Portfolio & Our Work',
    description:
      'Explore Narola Infotech flagship enterprise platforms, AI copilots, 3D digital twins, and cloud-native architectures.',
  });

  const categories = ['All', ...new Set(PORTFOLIO_PROJECTS.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHero
        eyebrow="PORTFOLIO / OUR WORK"
        title="Software Engineered to Lead Categories"
        subtitle="A curated selection of high-impact platforms, AI systems, and interactive 3D applications built for global innovators."
        breadcrumbs={[{ label: 'Portfolio' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#087CF0] text-white shadow-md shadow-[#087CF0]/30'
                    : 'bg-white text-[#061B3A]/75 border border-[#087CF0]/15 hover:border-[#087CF0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group rounded-3xl bg-white border border-[#087CF0]/12 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Futuristic Visual Header */}
                  <div className={`h-44 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-tech-grid-dark opacity-50" />
                    <div className="relative flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-[#B8E2FF]">{project.year}</span>
                    </div>
                    <div className="relative flex items-center gap-2 text-xs font-mono text-[#B8E2FF]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{project.client}</span>
                    </div>
                  </div>

                  <div className="p-7">
                    <h2 className="text-xl font-display font-bold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#061B3A]/70 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="mt-5 p-3.5 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12 text-xs font-semibold text-[#087CF0]">
                      Impact: {project.impact}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#F5F9FF] text-[#061B3A]/80 border border-[#061B3A]/8"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2">
                  {project.caseStudySlug ? (
                    <Link
                      to={`/case-studies/${project.caseStudySlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087CF0] hover:text-[#061B3A] transition-colors"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <Link
                      to="/quote"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#061B3A]/75 hover:text-[#087CF0] transition-colors"
                    >
                      <span>Request Similar Architecture</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
