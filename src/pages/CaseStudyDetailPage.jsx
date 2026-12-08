import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { CASE_STUDIES } from '../data/siteData';

export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const cs = CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];

  usePageSEO({
    title: cs.title,
    description: cs.summary,
  });

  return (
    <div>
      <PageHero
        eyebrow={`${cs.industry} · ${cs.duration}`}
        title={cs.title}
        subtitle={cs.summary}
        breadcrumbs={[
          { label: 'Case Studies', to: '/case-studies' },
          { label: cs.client },
        ]}
      >
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Case Studies</span>
        </Link>
      </PageHero>

      {/* Metrics Bar */}
      <section className="bg-white border-b border-[#087CF0]/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {cs.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/15 p-6">
              <div className="text-3xl font-display font-extrabold text-[#087CF0]">{m.value}</div>
              <div className="text-xs font-medium text-[#061B3A]/75 mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-3">
                01 · THE CHALLENGE
              </div>
              <p className="text-base text-[#061B3A]/80 leading-relaxed">{cs.challenge}</p>
            </div>

            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-3">
                02 · OUR ENGINEERED SOLUTION
              </div>
              <p className="text-base text-[#061B3A]/80 leading-relaxed">{cs.solution}</p>
            </div>

            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-5">
                03 · ARCHITECTURE HIGHLIGHTS
              </div>
              <div className="space-y-3.5">
                {cs.architectureHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#087CF0] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#061B3A]/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#061B3A] text-white p-8 shadow-xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF] mb-4">
                <Cpu className="w-4 h-4 text-[#168BFF]" />
                TECHNOLOGY DEPLOYED
              </div>
              <div className="flex flex-wrap gap-2">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/10 border border-[#B8E2FF]/25 text-[#B8E2FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <div className="text-xs font-mono text-[#B8E2FF]/75">CLIENT PARTNER</div>
                <div className="text-lg font-display font-bold mt-1">{cs.client}</div>
                <div className="text-xs text-[#B8E2FF]/75 mt-1">Headline Outcome: {cs.heroMetric}</div>
              </div>

              <Link
                to="/quote"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white text-sm font-semibold"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
