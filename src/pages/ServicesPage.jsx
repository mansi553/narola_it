import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Layers, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { SERVICES } from '../data/siteData';

export function ServicesPage() {
  usePageSEO({
    title: 'Services',
    description:
      'Explore Narola Infotech services: AI & Autonomous Systems, Custom Software Engineering, Cloud & DevOps, Web & Mobile Apps, UI/UX & 3D WebGL, and Cybersecurity.',
  });

  const models = [
    {
      title: 'Dedicated Product Pods',
      badge: 'MOST POPULAR',
      desc: 'A cohesive cross-functional squad (Architect, Engineers, Designer, QA) embedded directly into your roadmap.',
      points: ['Bi-weekly production releases', 'Full IP & repo transparency', 'Elastic scaling up or down'],
    },
    {
      title: 'Fixed-Scope Turnkey Build',
      badge: 'PREDICTABLE LAUNCH',
      desc: 'Ideal for well-defined MVPs, 3D flagship experiences, or legacy modernization milestones with clear timelines.',
      points: ['Locked milestone budget', 'Architecture blueprint included', 'Post-launch warranty & SRE handover'],
    },
    {
      title: 'AI & Architecture Advisory',
      badge: 'STRATEGIC SPRINT',
      desc: '2–4 week intensive technical audit, Cloud FinOps review, or AI feasibility prototype led by principal architects.',
      points: ['Actionable ROI roadmap', 'Working proof-of-concept', 'Security & scale stress matrix'],
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="OUR CAPABILITIES"
        title="Full-Spectrum Software & AI Engineering"
        subtitle="From foundational cloud infrastructure and custom enterprise platforms to autonomous AI agents and 60fps 3D web experiences."
        breadcrumbs={[{ label: 'Services' }]}
      />

      {/* Services Grid */}
      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group rounded-3xl bg-white border border-[#087CF0]/12 p-8 flex flex-col justify-between hover:border-[#087CF0]/45 hover:shadow-[0_28px_70px_-20px_rgba(8,124,240,0.22)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center shadow-lg shadow-[#087CF0]/25`}>
                      <ServiceIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5F9FF] text-[#087CF0] border border-[#087CF0]/15">
                      {service.heroTag}
                    </span>
                  </div>

                  <h2 className="text-2xl font-display font-bold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#061B3A]/70 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-[#087CF0]/10 pt-5">
                    {service.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-[#061B3A]/80">
                        <Check className="w-4 h-4 text-[#087CF0] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#087CF0]/10 flex items-center justify-between text-sm font-semibold text-[#087CF0]">
                  <span>View Service Details</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-2">
              <Layers className="w-3.5 h-3.5" />
              FLEXIBLE ENGAGEMENT MODELS
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#061B3A]">
              Structured Around Your Velocity
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {models.map((m) => (
              <div
                key={m.title}
                className="rounded-3xl bg-[#F5F9FF] border border-[#087CF0]/15 p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white text-[#087CF0] border border-[#087CF0]/20 mb-4">
                    <Sparkles className="w-3 h-3" />
                    {m.badge}
                  </span>
                  <h3 className="text-xl font-display font-bold text-[#061B3A]">{m.title}</h3>
                  <p className="mt-3 text-sm text-[#061B3A]/75 leading-relaxed">{m.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm text-[#061B3A]/85">
                        <Check className="w-4 h-4 text-[#087CF0]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/quote"
                  className="mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#061B3A] text-white text-sm font-semibold hover:bg-[#087CF0] transition-colors"
                >
                  Request Scope Proposal
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
