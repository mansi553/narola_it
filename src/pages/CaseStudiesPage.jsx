import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { CASE_STUDIES } from '../data/siteData';

export function CaseStudiesPage() {
  usePageSEO({
    title: 'Case Studies',
    description:
      'In-depth technical case studies demonstrating how Narola Infotech architects scalable FinTech, Healthcare AI, and 3D WebGL solutions.',
  });

  return (
    <div>
      <PageHero
        eyebrow="ARCHITECTURAL DEEP DIVES"
        title="Measurable Outcomes Through Engineering Rigor"
        subtitle="Explore the exact architectural challenges, technical breakthroughs, and verified production metrics behind our flagship client engagements."
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {CASE_STUDIES.map((cs, idx) => (
            <div
              key={cs.slug}
              className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#087CF0]/10 text-[#087CF0]">
                      0{idx + 1} · {cs.industry}
                    </span>
                    <span className="text-xs font-mono text-[#061B3A]/55">
                      Client: {cs.client} · {cs.duration}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#061B3A]">
                    {cs.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#061B3A]/75 leading-relaxed">
                    {cs.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {cs.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#F5F9FF] text-[#061B3A]/80 border border-[#087CF0]/12"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link
                      to={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#061B3A] text-white text-sm font-semibold hover:bg-[#087CF0] transition-colors"
                    >
                      <span>Inspect Full Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  {cs.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/15 p-5"
                    >
                      <div className="flex items-center gap-1.5 text-2xl font-display font-extrabold text-[#087CF0]">
                        <TrendingUp className="w-4 h-4" />
                        <span>{m.value}</span>
                      </div>
                      <div className="text-xs text-[#061B3A]/70 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
