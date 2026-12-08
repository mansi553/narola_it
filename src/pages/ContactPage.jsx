import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { usePageSEO } from '../hooks/usePageSEO';
import { COMPANY } from '../data/siteData';

export function ContactPage() {
  usePageSEO({
    title: 'Contact Us',
    description:
      'Connect with Narola Infotech global offices in San Francisco and Surat to discuss software engineering, AI systems, or strategic partnerships.',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    topic: 'Custom Software Engineering',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="CONTACT NAROLA INFOTECH"
        title="Let's Engineer Something Extraordinary"
        subtitle="Speak directly with a Principal Solutions Architect. No pushy sales scripts—just clear technical guidance."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-20 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Office & Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#061B3A] text-white p-8 shadow-xl space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-2xl font-display font-bold mt-1">Global Engineering Desks</h2>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-white/85 hover:text-[#B8E2FF]"
                >
                  <Mail className="w-5 h-5 text-[#168BFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">General & Partnerships</div>
                    <div className="text-[#B8E2FF]/80">{COMPANY.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-white/85">
                  <Phone className="w-5 h-5 text-[#168BFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">US & India Desks</div>
                    <div className="text-[#B8E2FF]/80">{COMPANY.phone}</div>
                    <div className="text-[#B8E2FF]/80">{COMPANY.indiaPhone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-white/85">
                  <Clock className="w-5 h-5 text-[#168BFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Response Guarantee</div>
                    <div className="text-[#B8E2FF]/80">Under 4 business hours worldwide</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#087CF0] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono text-[#087CF0] uppercase">US HEADQUARTERS</div>
                  <div className="font-semibold text-[#061B3A] mt-0.5">San Francisco</div>
                  <div className="text-sm text-[#061B3A]/70">{COMPANY.headquarters}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#087CF0]/10 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#087CF0] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono text-[#087CF0] uppercase">ENGINEERING HUB</div>
                  <div className="font-semibold text-[#061B3A] mt-0.5">Surat Innovation Campus</div>
                  <div className="text-sm text-[#061B3A]/70">{COMPANY.engineeringHub}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-display font-extrabold text-[#061B3A]">
                    Message Received, {form.name}!
                  </h2>
                  <p className="text-sm text-[#061B3A]/75 max-w-md mx-auto">
                    Our solutions team has logged your inquiry regarding{' '}
                    <strong>{form.topic}</strong> and will reply to{' '}
                    <strong>{form.email}</strong> within 4 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        company: '',
                        topic: 'Custom Software Engineering',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#087CF0] text-white text-sm font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-display font-extrabold text-[#061B3A]">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-[#061B3A]/65 mt-1">
                      Tell us about your vision, timeline, or technical challenge.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Technologies"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                        Primary Area of Interest
                      </label>
                      <select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                      >
                        <option>Custom Software Engineering</option>
                        <option>AI & Autonomous Systems</option>
                        <option>Cloud & DevOps Architecture</option>
                        <option>Web & Mobile Platforms</option>
                        <option>UI/UX & 3D Interactive Web</option>
                        <option>Cybersecurity & QA</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#061B3A] mb-1.5">
                      Project Brief *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your goals, key integrations, or target launch window..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white text-sm font-semibold shadow-lg shadow-[#087CF0]/30 hover:-translate-y-0.5 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
