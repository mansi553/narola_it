import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Cpu, Layers } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { SERVICES } from '../data/siteData';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const [openFaq, setOpenFaq] = useState(0);

  usePageSEO({
    title: service.title,
    description: service.shortDesc,
  });

  return (
    <div>
      <PageHero
        eyebrow={service.heroTag}
        title={service.title}
        subtitle={service.shortDesc}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white text-sm font-semibold shadow-lg shadow-[#087CF0]/40 hover:-translate-y-0.5 transition-all"
          >
            <span>Start a {service.title} Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Services</span>
          </Link>
        </div>
      </PageHero>

      {/* Key Performance Metrics Strip */}
      <section className="bg-white border-b border-[#087CF0]/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {service.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/15 p-6 flex items-center gap-5"
            >
              <div className="text-3xl sm:text-4xl font-display font-extrabold text-[#087CF0]">
                {m.value}
              </div>
              <div className="text-sm font-medium text-[#061B3A]/80">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Deep-Dive */}
          <div className="lg:col-span-7 space-y-10">
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center`}>
                  <ServiceIcon name={service.iconName} className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-display font-bold text-[#061B3A]">
                  Architectural Overview
                </h2>
              </div>
              <p className="text-base text-[#061B3A]/75 leading-relaxed">{service.overview}</p>
            </div>

            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-display font-bold text-[#061B3A] mb-6">
                Core Engineering Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#087CF0] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[#061B3A]/90">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive FAQ */}
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-display font-bold text-[#061B3A] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-[#087CF0]/15 overflow-hidden bg-[#F5F9FF]/60"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#061B3A]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#087CF0] transition-transform ${
                          openFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5 text-sm text-[#061B3A]/75 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#061B3A] text-white p-8 shadow-xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF] mb-4">
                <Layers className="w-4 h-4 text-[#168BFF]" />
                KEY DELIVERABLES
              </div>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                    <span className="w-2 h-2 rounded-full bg-[#168BFF] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-4">
                <Cpu className="w-4 h-4" />
                PRIMARY TECHNOLOGY STACK
              </div>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#F5F9FF] text-[#061B3A] border border-[#087CF0]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#087CF0] to-[#168BFF] p-8 text-white shadow-xl">
              <h3 className="text-xl font-display font-bold">Need a Custom Estimate?</h3>
              <p className="mt-2 text-sm text-white/85 leading-relaxed">
                Configure your timeline, architecture scope, and pod size in under 60 seconds.
              </p>
              <Link
                to="/quote"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#061B3A] text-sm font-semibold hover:bg-[#B8E2FF] transition-colors"
              >
                <span>Open Quote Builder</span>
                <ArrowRight className="w-4 h-4 text-[#087CF0]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white border-t border-[#087CF0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-[#061B3A] mb-8">
            Complementary Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="p-6 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12 hover:border-[#087CF0]/40 transition-all"
              >
                <div className="text-xs font-mono text-[#087CF0] mb-2">{rel.heroTag}</div>
                <div className="text-lg font-display font-bold text-[#061B3A]">{rel.title}</div>
                <p className="mt-2 text-xs text-[#061B3A]/70 line-clamp-2">{rel.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
