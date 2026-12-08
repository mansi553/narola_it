import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Globe2, MapPin, Sparkles, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { usePageSEO } from '../hooks/usePageSEO';
import { CAREERS_POSITIONS } from '../data/siteData';

export function CareersPage() {
  usePageSEO({
    title: 'Careers',
    description:
      'Join Narola Infotech’s global engineering, AI research, cloud architecture, and 3D WebGL design teams.',
  });

  const [deptFilter, setDeptFilter] = useState('All');
  const [selectedRole, setSelectedRole] = useState(null);
  const [appliedRoles, setAppliedRoles] = useState({});
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  const departments = ['All', ...new Set(CAREERS_POSITIONS.map((r) => r.department))];
  const visibleRoles =
    deptFilter === 'All'
      ? CAREERS_POSITIONS
      : CAREERS_POSITIONS.filter((r) => r.department === deptFilter);

  const handleApply = (e) => {
    e.preventDefault();
    if (!selectedRole || !applicantName.trim() || !applicantEmail.trim()) return;
    setAppliedRoles((prev) => ({ ...prev, [selectedRole.id]: true }));
    setApplicantName('');
    setApplicantEmail('');
    setPortfolioUrl('');
  };

  return (
    <div>
      <PageHero
        eyebrow="CAREERS AT NAROLA INFOTECH"
        title="Build Systems That Shape Tomorrow"
        subtitle="We hire curious architects, creative technologists, and autonomous builders who care deeply about software craft."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      {/* Culture Perks */}
      <section className="py-12 bg-white border-b border-[#087CF0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: 'Remote-First Flexibility', desc: 'Collaborate asynchronously across US, EU, and India hubs.' },
            { title: 'Annual R&D Learning Budget', desc: '$3,000 yearly stipend for conferences, GPUs, and certifications.' },
            { title: 'High-Autonomy Pods', desc: 'Small senior squads with zero unnecessary bureaucracy.' },
          ].map((perk) => (
            <div key={perk.title} className="p-6 rounded-2xl bg-[#F5F9FF] border border-[#087CF0]/12">
              <Sparkles className="w-5 h-5 text-[#087CF0] mb-2" />
              <div className="font-display font-bold text-[#061B3A]">{perk.title}</div>
              <p className="text-xs text-[#061B3A]/70 mt-1">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#061B3A]">
              Open Positions ({visibleRoles.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDeptFilter(d)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    deptFilter === d
                      ? 'bg-[#087CF0] text-white'
                      : 'bg-white text-[#061B3A]/75 border border-[#087CF0]/15 hover:border-[#087CF0]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleRoles.map((role) => (
              <div
                key={role.id}
                className="rounded-3xl bg-white border border-[#087CF0]/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#087CF0]/40 hover:shadow-lg transition-all"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-[#087CF0]/10 text-[#087CF0]">
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#061B3A]/65">
                      <MapPin className="w-3.5 h-3.5 text-[#087CF0]" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#061B3A]/65">
                      <Briefcase className="w-3.5 h-3.5 text-[#087CF0]" />
                      {role.experience}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-[#061B3A]">{role.title}</h3>
                  <p className="text-sm text-[#061B3A]/70">{role.summary}</p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                  <div className="text-sm font-mono font-semibold text-[#061B3A]">{role.comp}</div>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold bg-[#061B3A] text-white hover:bg-[#087CF0] transition-colors"
                  >
                    {appliedRoles[role.id] ? 'Application Sent ✓' : 'View & Apply'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Modal */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 bg-[#061B3A]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#087CF0]/20">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#087CF0]/10">
              <div>
                <div className="text-xs font-mono text-[#087CF0] uppercase">
                  {selectedRole.department} · {selectedRole.location}
                </div>
                <h3 className="text-2xl font-display font-extrabold text-[#061B3A] mt-1">
                  {selectedRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="p-2 rounded-full bg-[#F5F9FF] text-[#061B3A] hover:bg-[#087CF0] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-5">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#087CF0] mb-2">
                  Responsibilities
                </h4>
                <ul className="space-y-2">
                  {selectedRole.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm text-[#061B3A]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#087CF0] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#087CF0] mb-2">
                  Requirements
                </h4>
                <ul className="space-y-2">
                  {selectedRole.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm text-[#061B3A]/80">
                      <Globe2 className="w-4 h-4 text-[#087CF0] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {appliedRoles[selectedRole.id] ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                  <div className="font-bold mb-1">Application Received!</div>
                  Thank you for applying for <strong>{selectedRole.title}</strong>. Our engineering
                  talent team will review your profile within 48 hours.
                </div>
              ) : (
                <form onSubmit={handleApply} className="pt-4 border-t border-[#087CF0]/10 space-y-4">
                  <h4 className="text-base font-display font-bold text-[#061B3A]">
                    Quick Application
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                    />
                  </div>
                  <input
                    type="url"
                    placeholder="GitHub / LinkedIn / Portfolio URL"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F9FF] border border-[#087CF0]/20 text-sm focus:outline-none focus:border-[#087CF0]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white font-semibold text-sm hover:shadow-lg transition-all"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
