import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Cpu, Globe2, ShieldCheck, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import { COMPANY } from '../data/siteData';

export function AboutPage() {
  usePageSEO({
    title: 'About Us',
    description:
      'Discover Narola Infotech — 19+ years of international IT consulting, AI innovation, and enterprise software engineering.',
  });

  const pillars = [
    {
      icon: Cpu,
      title: 'Engineering First Culture',
      desc: 'Every engagement is led by principal architects who write production code, review schemas, and champion clean maintainability.',
    },
    {
      icon: Compass,
      title: 'Design-Led Product Thinking',
      desc: 'We fuse creative direction, spatial 3D motion, and human-centered research so complex software feels effortless.',
    },
    {
      icon: ShieldCheck,
      title: 'Security & Reliability by Default',
      desc: 'Zero-trust identity, automated CI security gates, and multi-region SRE observability are embedded from commit one.',
    },
    {
      icon: Users,
      title: 'Transparent Global Pods',
      desc: 'Autonomous squads aligned across US, European, and APAC time zones delivering measurable progress every two weeks.',
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="ABOUT NAROLA INFOTECH"
        title="Technology That Drives Your Business Forward."
        subtitle="Founded in 2005, Narola Infotech has evolved into an international software engineering, AI systems, and spatial digital product partner trusted by high-growth innovators and global enterprises."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Brand Identity & Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0]">
                OUR MISSION & PHILOSOPHY
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#061B3A]">
                Turning Bold Technical Ambitions Into Durable Competitive Advantage
              </h2>
              <p className="text-[#061B3A]/75 leading-relaxed">
                Software is no longer a back-office utility—it is your company&apos;s primary product,
                brand impression, and growth engine. We exist to bridge visionary leadership with
                world-class engineering execution.
              </p>
              <p className="text-[#061B3A]/75 leading-relaxed">
                With engineering hubs spanning San Francisco and Surat, our 350+ specialists combine
                deep domain experience across FinTech, MedTech, Logistics, and Enterprise SaaS with
                modern breakthroughs in Generative AI and WebGL 3D computing.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {COMPANY.stats.map((s) => (
                  <div key={s.label} className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12">
                    <div className="text-2xl font-display font-extrabold text-[#087CF0]">{s.value}</div>
                    <div className="text-xs text-[#061B3A]/70 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-[#061B3A] via-[#09295B] to-[#087CF0] p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-tech-grid-dark opacity-60" />
                <div className="relative flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-white/15">
                  <div className="w-24 h-24 rounded-3xl bg-white p-2.5 shadow-[0_0_40px_rgba(184,226,255,0.45)] shrink-0">
                    <img
                      src="/narola-logo.png"
                      alt="Narola Infotech Official Logo"
                      className="w-full h-full object-contain rounded-2xl"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                      THE ORBITAL MARK
                    </div>
                    <h3 className="text-2xl font-display font-bold mt-1">Continuous Innovation</h3>
                    <p className="text-sm text-[#B8E2FF]/80 mt-2">
                      Our dual-crescent emblem represents perpetual momentum: strategy and execution
                      revolving in lockstep around client outcomes.
                    </p>
                  </div>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8">
                  <div className="rounded-2xl bg-white/8 border border-white/15 p-4">
                    <Globe2 className="w-5 h-5 text-[#B8E2FF] mb-2" />
                    <div className="text-sm font-semibold">Global Footprint</div>
                    <div className="text-xs text-[#B8E2FF]/75 mt-1">
                      Clients served across 30+ countries in North America, Europe & APAC
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/8 border border-white/15 p-4">
                    <Award className="w-5 h-5 text-[#B8E2FF] mb-2" />
                    <div className="text-sm font-semibold">96% Client Retention</div>
                    <div className="text-xs text-[#B8E2FF]/75 mt-1">
                      Multi-year strategic partnerships built on predictable delivery
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-2">
              HOW WE OPERATE
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#061B3A]">
              Four Pillars of Narola Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 shadow-sm hover:shadow-xl hover:border-[#087CF0]/35 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#087CF0]/10 text-[#087CF0] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-[#061B3A] mb-2">{p.title}</h3>
                  <p className="text-sm sm:text-base text-[#061B3A]/75 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087CF0] text-white text-sm font-semibold hover:bg-[#061B3A] transition-colors"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#087CF0]/25 text-[#061B3A] text-sm font-semibold hover:border-[#087CF0] transition-colors"
            >
              Join Our Engineering Team
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
