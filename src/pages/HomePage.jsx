import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { HeroOrb3D } from '../components/HeroOrb3D';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';
import {
  CASE_STUDIES,
  COMPANY,
  INSIGHTS_POSTS,
  PROCESS_PHASES,
  SERVICES,
  TECH_ECOSYSTEM_ROW_1,
  TECH_ECOSYSTEM_ROW_2,
} from '../data/siteData';

export function HomePage() {
  usePageSEO({
    title: "Building Tomorrow's Technology, Today",
    description:
      'NAROLA INFOTECH engineers enterprise AI systems, custom software platforms, cloud architecture, and interactive 3D web experiences.',
  });

  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setParallax({ x, y });
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. CINEMATIC 3D HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex items-center pt-24 pb-16 bg-[#061B3A] text-white overflow-hidden"
      >
        {/* Atmospheric Lighting & Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 left-1/4 w-[860px] h-[640px] rounded-full bg-[#087CF0]/28 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[680px] h-[540px] rounded-full bg-[#168BFF]/22 blur-[140px]"
        />
        <div className="absolute inset-0 bg-tech-grid-dark opacity-90" />

        {/* Subtle Concentric Orbital Rings in Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-[#B8E2FF]/10 hidden lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[13%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-[#168BFF]/15 hidden lg:block"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/8 border border-[#B8E2FF]/25 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#168BFF] animate-ping" />
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                  NAROLA INFOTECH · GLOBAL IT ENGINEERING
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-display font-extrabold tracking-tight leading-[1.06]">
                Building Tomorrow&apos;s{' '}
                <span className="text-gradient-blue">Technology, Today.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#B8E2FF]/88 leading-relaxed max-w-xl">
                We transform ambitious ideas into powerful digital solutions through innovation,
                creativity and cutting-edge technology.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#087CF0] to-[#168BFF] shadow-[0_14px_38px_-6px_rgba(22,139,255,0.65)] hover:shadow-[0_18px_44px_-4px_rgba(22,139,255,0.85)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-semibold text-white bg-white/8 border border-[#B8E2FF]/25 backdrop-blur-md hover:bg-white/15 hover:border-[#B8E2FF]/50 transition-all duration-300"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B8E2FF]" />
                </Link>
              </div>

              {/* Hero Micro Proof Bar */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">19+</div>
                  <div className="text-xs text-[#B8E2FF]/75 mt-0.5">Years Engineering</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">1,400+</div>
                  <div className="text-xs text-[#B8E2FF]/75 mt-0.5">Solutions Delivered</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#168BFF]">99.98%</div>
                  <div className="text-xs text-[#B8E2FF]/75 mt-0.5">Cloud SLA Uptime</div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive 3D Logo Sculpture + Floating Glass Cards */}
            <div className="lg:col-span-6 relative">
              <HeroOrb3D />

              {/* Floating Glass Card 1 - Top Left */}
              <motion.div
                style={{
                  transform: `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="hidden sm:flex glass-panel-dark rounded-2xl p-3.5 items-center gap-3 absolute top-8 left-0 lg:left-2 transition-transform duration-150 ease-out"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#087CF0] to-[#168BFF] flex items-center justify-center shadow-[0_0_20px_rgba(22,139,255,0.6)]">
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#B8E2FF]">
                    AI Core Engine
                  </div>
                  <div className="text-sm font-semibold text-white">4.2x Faster Ops</div>
                </div>
              </motion.div>

              {/* Floating Glass Card 2 - Bottom Right */}
              <motion.div
                style={{
                  transform: `translate3d(${parallax.x * 0.55}px, ${parallax.y * 0.55}px, 0)`,
                }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="hidden sm:flex glass-panel-dark rounded-2xl p-3.5 items-center gap-3 absolute bottom-10 right-0 lg:right-2 transition-transform duration-150 ease-out"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#B8E2FF]/30 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#B8E2FF]" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#B8E2FF]">
                    Zero-Trust Mesh
                  </div>
                  <div className="text-sm font-semibold text-white">SOC2 · ISO 27001</div>
                </div>
              </motion.div>

              {/* Floating Glass Card 3 - Top Right */}
              <motion.div
                style={{
                  transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * -0.35}px, 0)`,
                }}
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="hidden md:flex glass-panel-dark rounded-full px-4 py-2 items-center gap-2 absolute top-4 right-4 transition-transform duration-150 ease-out"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-[#B8E2FF]">Interactive 3D · Move Cursor</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECHNOLOGIES ECOSYSTEM MARQUEE */}
      <section className="py-12 bg-white border-b border-[#087CF0]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0]">
            <Zap className="w-3.5 h-3.5" />
            Powered By Modern Core Technologies
          </div>
          <Link to="/tech-stack" className="text-xs font-semibold text-[#061B3A]/75 hover:text-[#087CF0]">
            Explore Full Technology Stack →
          </Link>
        </div>

        <div className="marquee-wrapper space-y-3">
          {/* Row 1 */}
          <div className="animate-marquee gap-4">
            {[...TECH_ECOSYSTEM_ROW_1, ...TECH_ECOSYSTEM_ROW_1].map((tech, idx) => (
              <div
                key={`r1-${idx}`}
                className="mx-2 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12 hover:border-[#087CF0]/40 hover:shadow-md transition-all"
              >
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#087CF0] to-[#168BFF] text-white font-mono text-xs font-bold flex items-center justify-center">
                  {tech.badge}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#061B3A] whitespace-nowrap">{tech.name}</div>
                  <div className="text-[11px] font-mono text-[#061B3A]/55">{tech.category}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="animate-marquee-reverse gap-4">
            {[...TECH_ECOSYSTEM_ROW_2, ...TECH_ECOSYSTEM_ROW_2].map((tech, idx) => (
              <div
                key={`r2-${idx}`}
                className="mx-2 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-[#061B3A]/10 hover:border-[#168BFF]/45 hover:shadow-md transition-all"
              >
                <span className="w-8 h-8 rounded-lg bg-[#061B3A] text-[#B8E2FF] font-mono text-xs font-bold flex items-center justify-center">
                  {tech.badge}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#061B3A] whitespace-nowrap">{tech.name}</div>
                  <div className="text-[11px] font-mono text-[#061B3A]/55">{tech.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW – SPLIT LAYOUT */}
      <section className="py-24 bg-[#F5F9FF] bg-tech-grid-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087CF0]/10 border border-[#087CF0]/20 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0]">
                ABOUT NAROLA INFOTECH
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-[#061B3A] leading-[1.1]">
                Technology That Drives Your Business Forward.
              </h2>

              <p className="text-base sm:text-lg text-[#061B3A]/75 leading-relaxed">
                Since {COMPANY.founded}, Narola Infotech has partnered with ambitious startups and
                global enterprises to turn complex operational challenges into resilient, category-defining
                digital platforms.
              </p>

              <div className="space-y-3.5 pt-2">
                {[
                  'Full-lifecycle architecture from AI research to multi-region SRE operations',
                  'Dedicated cross-functional engineering pods with transparent 2-week sprints',
                  'Human-centric UI/UX & spatial 3D interfaces engineered for measurable ROI',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#087CF0] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#061B3A]/85 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#061B3A] text-white hover:bg-[#087CF0] transition-colors shadow-lg shadow-[#061B3A]/15"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#061B3A] bg-white border border-[#087CF0]/20 hover:border-[#087CF0] transition-colors"
                >
                  <span>See How We Deliver</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Visual Split Card with Brand Emblem & Metrics */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl bg-gradient-to-br from-[#061B3A] via-[#0A2B5E] to-[#087CF0] p-7 sm:p-10 text-white shadow-[0_32px_70px_-20px_rgba(6,27,58,0.4)] overflow-hidden">
                <div className="absolute inset-0 bg-tech-grid-dark opacity-60" />

                <div className="relative flex items-center justify-between pb-8 border-b border-white/15">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-[0_0_30px_rgba(184,226,255,0.4)] shrink-0">
                      <img
                        src="/narola-logo.png"
                        alt="Narola Infotech Brand Identity"
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                        Engineering Identity
                      </div>
                      <div className="text-xl font-display font-bold">NAROLA INFOTECH</div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#B8E2FF]/25 text-xs font-mono text-[#B8E2FF]">
                    <Globe className="w-3.5 h-3.5" /> Global Pods
                  </span>
                </div>

                <div className="relative grid grid-cols-2 gap-4 pt-8">
                  {COMPANY.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white/8 border border-white/12 backdrop-blur-md p-5 hover:bg-white/12 transition-colors"
                    >
                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs text-[#B8E2FF]/80 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SHOWCASE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0]">
                CORE CAPABILITIES
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#061B3A]">
                End-to-End Digital Engineering
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#087CF0] hover:text-[#061B3A] transition-colors"
            >
              <span>View All Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group h-full flex flex-col justify-between rounded-3xl bg-[#F5F9FF] border border-[#087CF0]/12 p-7 hover:bg-white hover:border-[#087CF0]/40 hover:shadow-[0_24px_60px_-18px_rgba(8,124,240,0.22)] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center shadow-lg shadow-[#087CF0]/25 group-hover:scale-105 transition-transform`}>
                        <ServiceIcon name={service.iconName} className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-[#087CF0] border border-[#087CF0]/15">
                        {service.heroTag}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#061B3A]/70 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#087CF0]/10 flex items-center justify-between text-xs font-semibold text-[#061B3A] group-hover:text-[#087CF0]">
                    <span>Explore Service Architecture</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED CASE STUDIES */}
      <section className="py-24 bg-[#061B3A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full bg-[#087CF0]/20 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                <TrendingUp className="w-3.5 h-3.5 text-[#168BFF]" />
                PROVEN IMPACT
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold">
                Flagship Case Studies
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/portfolio"
                className="text-sm font-semibold text-[#B8E2FF] hover:text-white transition-colors"
              >
                All Portfolio →
              </Link>
              <Link
                to="/case-studies"
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-white/10 border border-[#B8E2FF]/25 hover:bg-white/15 transition-colors"
              >
                Read Case Studies
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {CASE_STUDIES.slice(0, 2).map((cs) => (
              <Link
                key={cs.slug}
                to={`/case-studies/${cs.slug}`}
                className="group glass-panel-dark rounded-3xl p-8 hover:border-[#168BFF]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#087CF0]/25 border border-[#168BFF]/35 text-[#B8E2FF]">
                      {cs.industry}
                    </span>
                    <span className="text-xs font-mono text-[#B8E2FF]/75">{cs.duration}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-[#B8E2FF] transition-colors">
                    {cs.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#B8E2FF]/80 leading-relaxed">{cs.summary}</p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-lg font-display font-bold text-white">{m.value}</div>
                      <div className="text-[11px] text-[#B8E2FF]/70">{m.label}</div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS STRIP + INSIGHTS PREVIEW */}
      <section className="py-24 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-2">
                EXECUTION METHODOLOGY
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#061B3A]">
                How We Engineer Predictable Velocity
              </h2>
            </div>
            <Link to="/process" className="text-sm font-semibold text-[#087CF0] hover:underline">
              Explore 6-Phase Process →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
            {PROCESS_PHASES.slice(0, 4).map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl bg-white border border-[#087CF0]/12 p-6 shadow-sm hover:shadow-lg hover:border-[#087CF0]/35 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-display font-extrabold text-[#087CF0]">{phase.step}</span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#F5F9FF] text-[#061B3A]/70">
                    {phase.duration}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-[#061B3A] mb-2">{phase.title}</h3>
                <p className="text-sm text-[#061B3A]/70 leading-relaxed">{phase.summary}</p>
              </div>
            ))}
          </div>

          {/* Latest Insights */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                THOUGHT LEADERSHIP
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#061B3A]">
                Latest Engineering Insights
              </h2>
            </div>
            <Link to="/insights" className="text-sm font-semibold text-[#087CF0] hover:underline">
              All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/insights/${post.slug}`}
                className="group rounded-3xl bg-white border border-[#087CF0]/12 p-7 hover:border-[#087CF0]/40 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#087CF0] mb-4">
                    <span>{post.category}</span>
                    <span className="text-[#061B3A]/50">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#061B3A]/70 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#087CF0]/10 flex items-center justify-between text-xs text-[#061B3A]/65">
                  <span>{post.author.name}</span>
                  <span className="font-semibold text-[#087CF0] inline-flex items-center gap-1">
                    Read <Layers className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
