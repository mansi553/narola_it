import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { INDUSTRIES } from '../data/siteData';

export function IndustriesPage() {
  usePageSEO({
    title: 'Industries',
    description:
      'Specialized software, AI, and cloud architecture across FinTech, Healthcare, Enterprise SaaS, E-Commerce, Logistics, EdTech, PropTech, and CleanTech.',
  });

  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) || INDUSTRIES[0];

  return (
    <div>
      <PageHero
        eyebrow="DOMAIN EXPERTISE"
        title="Vertical Intelligence Meets Modern Software Craft"
        subtitle="We combine regulatory compliance mastery, industry data standards, and cutting-edge AI/3D engineering across eight high-velocity sectors."
        breadcrumbs={[{ label: 'Industries' }]}
      />

      {/* Interactive Industry Explorer */}
      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Selector Pills */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {INDUSTRIES.map((ind) => {
                const isActive = ind.id === selectedId;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setSelectedId(ind.id)}
                    className={`text-left px-5 py-4 rounded-2xl border transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#061B3A] text-white border-[#061B3A] shadow-lg shadow-[#061B3A]/20'
                        : 'bg-white text-[#061B3A] border-[#087CF0]/12 hover:border-[#087CF0]/40'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                          isActive ? 'text-[#B8E2FF]' : 'text-[#087CF0]'
                        }`}
                      >
                        {ind.tag}
                      </div>
                      <div className="font-display font-bold text-base mt-0.5">{ind.name}</div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#168BFF]' : 'text-[#061B3A]/35'}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#087CF0]/15 p-8 sm:p-10 shadow-xl sticky top-28">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087CF0]/10 text-[#087CF0] text-xs font-mono uppercase tracking-wider mb-5">
                <Globe2 className="w-3.5 h-3.5" />
                {activeIndustry.tag} SOLUTIONS
              </div>

              <h2 className="text-3xl font-display font-extrabold text-[#061B3A]">
                {activeIndustry.name}
              </h2>
              <p className="mt-4 text-base text-[#061B3A]/75 leading-relaxed">
                {activeIndustry.summary}
              </p>

              <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-[#061B3A] to-[#087CF0] text-white">
                <div className="text-xs font-mono uppercase tracking-wider text-[#B8E2FF]">
                  BENCHMARK OUTCOME
                </div>
                <div className="text-lg font-display font-bold mt-1">{activeIndustry.stats}</div>
              </div>

              <div className="mt-8">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#061B3A]/60 mb-4">
                  Signature Solutions Built
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeIndustry.solutions.map((sol) => (
                    <div
                      key={sol}
                      className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12 flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#087CF0] shrink-0" />
                      <span className="text-sm font-semibold text-[#061B3A]">{sol}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#087CF0]/10 flex flex-wrap gap-4">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#087CF0] text-white text-sm font-semibold hover:bg-[#061B3A] transition-colors"
                >
                  <span>Discuss {activeIndustry.tag} Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F9FF] text-[#061B3A] text-sm font-semibold hover:bg-[#B8E2FF]/40 transition-colors"
                >
                  <span>View Related Case Studies</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
