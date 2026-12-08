import React, { useMemo, useState } from 'react';
import { Check, CheckCircle2, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { usePageSEO } from '../hooks/usePageSEO';
import { SERVICES } from '../data/siteData';

const TIMELINES = [
  { id: 'rapid', label: 'Rapid MVP (6–8 Weeks)', multiplier: 1.0 },
  { id: 'standard', label: 'Full Platform (3–5 Months)', multiplier: 1.4 },
  { id: 'enterprise', label: 'Enterprise Rollout (6+ Months)', multiplier: 1.9 },
];

const POD_SIZES = [
  { id: 'core', label: 'Core Pod (3–4 Specialists)', base: 28000 },
  { id: 'growth', label: 'Scale Pod (6–8 Specialists)', base: 52000 },
  { id: 'enterprise', label: 'Multi-Pod Tribe (10+ Experts)', base: 92000 },
];

export function QuotePage() {
  usePageSEO({
    title: 'Get a Quote',
    description:
      'Configure your software, AI, cloud, or 3D engineering scope and receive an instant architectural estimate from Narola Infotech.',
  });

  const [selectedServices, setSelectedServices] = useState(['custom-software-engineering']);
  const [timeline, setTimeline] = useState('standard');
  const [podSize, setPodSize] = useState('core');
  const [details, setDetails] = useState({ name: '', email: '', company: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (slug) => {
    setSelectedServices((prev) =>
      prev.includes(slug)
        ? prev.length > 1
          ? prev.filter((s) => s !== slug)
          : prev
        : [...prev, slug]
    );
  };

  const estimate = useMemo(() => {
    const podObj = POD_SIZES.find((p) => p.id === podSize) || POD_SIZES[0];
    const timeObj = TIMELINES.find((t) => t.id === timeline) || TIMELINES[1];
    const scopeFactor = 1 + (selectedServices.length - 1) * 0.22;
    const low = Math.round((podObj.base * timeObj.multiplier * scopeFactor) / 1000) * 1000;
    const high = Math.round((low * 1.28) / 1000) * 1000;
    return {
      range: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
      timelineLabel: timeObj.label,
      podLabel: podObj.label,
    };
  }, [selectedServices, timeline, podSize]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!details.name.trim() || !details.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="INTERACTIVE SCOPE BUILDER"
        title="Configure Your Project & Get a Custom Quote"
        subtitle="Select your desired engineering capabilities, pod size, and launch horizon for an instant architectural ballpark and tailored proposal."
        breadcrumbs={[{ label: 'Get a Quote' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Configurator Left */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Services */}
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-7 sm:p-8 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-1">
                STEP 01 · CAPABILITIES
              </div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-5">
                Which capabilities do you need?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((srv) => {
                  const active = selectedServices.includes(srv.slug);
                  return (
                    <button
                      key={srv.slug}
                      type="button"
                      onClick={() => toggleService(srv.slug)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                        active
                          ? 'bg-[#087CF0]/8 border-[#087CF0] text-[#061B3A]'
                          : 'bg-[#F5F9FF]/60 border-[#087CF0]/12 text-[#061B3A]/75 hover:border-[#087CF0]/35'
                      }`}
                    >
                      <span className="text-sm font-semibold">{srv.title}</span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          active ? 'bg-[#087CF0] text-white' : 'bg-white border border-[#087CF0]/25'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Timeline & Pod Size */}
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-7 sm:p-8 shadow-sm space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0] mb-1">
                  STEP 02 · VELOCITY & TEAM
                </div>
                <h2 className="text-xl font-display font-bold text-[#061B3A] mb-4">
                  Target Delivery Horizon
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TIMELINES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(t.id)}
                      className={`p-4 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        timeline === t.id
                          ? 'bg-[#061B3A] text-white border-[#061B3A]'
                          : 'bg-[#F5F9FF] text-[#061B3A] border-[#087CF0]/15 hover:border-[#087CF0]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-display font-bold text-[#061B3A] mb-3">
                  Recommended Engineering Pod
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {POD_SIZES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPodSize(p.id)}
                      className={`p-4 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        podSize === p.id
                          ? 'bg-[#087CF0] text-white border-[#087CF0]'
                          : 'bg-[#F5F9FF] text-[#061B3A] border-[#087CF0]/15 hover:border-[#087CF0]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Contact Details */}
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-7 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#061B3A]">
                    Proposal Request Confirmed!
                  </h3>
                  <p className="text-sm text-[#061B3A]/75 max-w-md mx-auto">
                    Thank you, <strong>{details.name}</strong>. Our Principal Architect will send
                    your tailored technical blueprint and detailed milestone breakdown to{' '}
                    <strong>{details.email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#087CF0] text-white text-xs font-semibold"
                  >
                    Modify Configuration
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#087CF0]">
                    STEP 03 · RECEIVE TAILORED PROPOSAL
                  </div>
                  <h2 className="text-xl font-display font-bold text-[#061B3A]">
                    Where should we send your blueprint?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={details.name}
                      onChange={(e) => setDetails({ ...details, name: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Work Email *"
                      value={details.email}
                      onChange={(e) => setDetails({ ...details, email: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={details.company}
                    onChange={(e) => setDetails({ ...details, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                  />
                  <textarea
                    rows={3}
                    placeholder="Key features, compliance needs (HIPAA/SOC2), or reference links..."
                    value={details.notes}
                    onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                  />
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white font-semibold text-sm shadow-lg shadow-[#087CF0]/30 hover:-translate-y-0.5 transition-all"
                  >
                    Generate Official Quote & Architecture Call
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Live Estimate Summary Right */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl bg-[#061B3A] text-white p-8 shadow-2xl space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                <Sparkles className="w-4 h-4 text-[#168BFF]" />
                LIVE SCOPE SUMMARY
              </div>

              <div>
                <div className="text-xs text-[#B8E2FF]/75">Estimated Investment Range</div>
                <div className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">
                  {estimate.range}
                </div>
                <div className="text-[11px] text-[#B8E2FF]/65 mt-1">
                  Indicative estimate refined after Discovery Sprint
                </div>
              </div>

              <div className="pt-5 border-t border-white/15 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#B8E2FF]/75">Horizon</span>
                  <span className="font-semibold">{estimate.timelineLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#B8E2FF]/75">Pod Structure</span>
                  <span className="font-semibold">{estimate.podLabel}</span>
                </div>
                <div className="pt-2">
                  <div className="text-[#B8E2FF]/75 mb-2">Selected Capabilities ({selectedServices.length})</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedServices.map((slug) => {
                      const s = SERVICES.find((srv) => srv.slug === slug);
                      return (
                        <span
                          key={slug}
                          className="px-3 py-1 rounded-full text-xs bg-white/10 border border-[#B8E2FF]/25 text-[#B8E2FF]"
                        >
                          {s?.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/8 border border-white/12 text-xs text-[#B8E2FF]/85 leading-relaxed">
                Every Narola Infotech proposal includes full IP ownership, automated CI/CD setup,
                and an NDA signed prior to technical discovery.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
