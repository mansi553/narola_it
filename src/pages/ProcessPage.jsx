import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Workflow } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { PROCESS_PHASES } from '../data/siteData';

export function ProcessPage() {
  usePageSEO({
    title: 'Our Process',
    description:
      'Discover Narola Infotech’s 6-phase software delivery lifecycle: Discovery, System Architecture, Agile Engineering, Hardening, Launch, and Autonomous Scale.',
  });

  return (
    <div>
      <PageHero
        eyebrow="OUR PROCESS"
        title="Precision Delivery From Vision to Global Scale"
        subtitle="A battle-tested 6-phase engineering methodology built for transparency, zero-downtime releases, and measurable business ROI."
        breadcrumbs={[{ label: 'Our Process' }]}
      />

      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {PROCESS_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="rounded-3xl bg-white border border-[#087CF0]/12 p-7 sm:p-9 shadow-sm hover:shadow-xl hover:border-[#087CF0]/35 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="shrink-0 flex items-center gap-4 md:flex-col md:items-start">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#061B3A] to-[#087CF0] text-white font-display font-extrabold text-xl flex items-center justify-center shadow-lg">
                    {phase.step}
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#F5F9FF] text-[#087CF0] border border-[#087CF0]/15">
                    {phase.duration}
                  </span>
                </div>

                <div className="flex-1 space-y-4">
                  <h2 className="text-2xl font-display font-bold text-[#061B3A]">{phase.title}</h2>
                  <p className="text-sm sm:text-base text-[#061B3A]/75 leading-relaxed">
                    {phase.summary}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    {phase.outputs.map((out) => (
                      <span
                        key={out}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#F5F9FF] text-[#061B3A] border border-[#087CF0]/15"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#087CF0]" />
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-8 flex justify-center">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white text-sm font-semibold shadow-lg shadow-[#087CF0]/35 hover:-translate-y-0.5 transition-all"
            >
              <Workflow className="w-4 h-4" />
              <span>Kick Off Phase 01 With Our Architects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
