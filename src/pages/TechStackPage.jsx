import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { TECH_STACK_CATEGORIES } from '../data/siteData';

export function TechStackPage() {
  usePageSEO({
    title: 'Technology Stack',
    description:
      'Explore the modern frameworks, AI engines, 3D WebGL tools, and multi-cloud DevOps technologies powering Narola Infotech builds.',
  });

  const [activeCat, setActiveCat] = useState('All');
  const categories = ['All', ...TECH_STACK_CATEGORIES.map((c) => c.category)];

  const visibleGroups =
    activeCat === 'All'
      ? TECH_STACK_CATEGORIES
      : TECH_STACK_CATEGORIES.filter((c) => c.category === activeCat);

  return (
    <div>
      <PageHero
        eyebrow="TECHNOLOGY RADAR"
        title="Modern Architectures Built With Proven Tools"
        subtitle="We select high-leverage, battle-tested languages, AI runtimes, and cloud primitives engineered for decades of maintainability."
        breadcrumbs={[{ label: 'Technology Stack' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCat === cat
                    ? 'bg-[#061B3A] text-white shadow-md'
                    : 'bg-white text-[#061B3A]/75 border border-[#087CF0]/15 hover:border-[#087CF0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {visibleGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#087CF0]/10 mb-8">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-1">
                      <Cpu className="w-3.5 h-3.5" />
                      STACK LAYER
                    </div>
                    <h2 className="text-2xl font-display font-bold text-[#061B3A]">
                      {group.category}
                    </h2>
                  </div>
                  <p className="text-sm text-[#061B3A]/70 max-w-md">{group.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-5 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12 hover:border-[#087CF0]/40 transition-all flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-base font-display font-bold text-[#061B3A]">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#061B3A]/65 mt-1">{item.role}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-white text-[#087CF0] border border-[#087CF0]/15 shrink-0">
                        {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#087CF0] text-white text-sm font-semibold hover:bg-[#061B3A] transition-colors"
            >
              <span>Consult Our Architects on Stack Selection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
