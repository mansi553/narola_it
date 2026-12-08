import React from 'react';
import { PageHero } from '../components/PageHero';
import { usePageSEO } from '../hooks/usePageSEO';
import { COMPANY } from '../data/siteData';

export function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy',
    description: 'Narola Infotech privacy practices, data governance, and GDPR/CCPA compliance commitments.',
  });

  return (
    <div>
      <PageHero
        eyebrow="LEGAL & COMPLIANCE"
        title="Privacy Policy"
        subtitle="Effective Date: January 1, 2026 · Committed to transparent, zero-trust protection of client and visitor information."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-[#061B3A]/80 leading-relaxed">
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">1. Information We Collect</h2>
              <p>
                {COMPANY.name} collects contact details (such as your name, work email, organization,
                and project specifications) solely when you voluntarily submit an inquiry, quote request,
                or career application through our website.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">2. How We Use Your Data</h2>
              <p>
                Submitted information is used exclusively to evaluate technical scopes, deliver requested
                proposals, schedule engineering consultations, and review job applications. We never sell,
                rent, or broker personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">3. Security & Retention</h2>
              <p>
                All communications are encrypted in transit (TLS 1.3) and stored under role-based access
                controls aligned with ISO 27001 and SOC2 standards. You may request export or deletion
                of your records anytime at <span className="text-[#087CF0] font-medium">{COMPANY.email}</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsConditionsPage() {
  usePageSEO({
    title: 'Terms & Conditions',
    description: 'Terms of service, intellectual property rights, and engagement principles for Narola Infotech.',
  });

  return (
    <div>
      <PageHero
        eyebrow="LEGAL & GOVERNANCE"
        title="Terms & Conditions"
        subtitle="Effective Date: January 1, 2026 · Guidelines governing access to Narola Infotech digital properties and advisory estimates."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-16 bg-[#F5F9FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#087CF0]/12 p-8 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-[#061B3A]/80 leading-relaxed">
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">1. Acceptance of Terms</h2>
              <p>
                By accessing the {COMPANY.name} website, you agree to these Terms & Conditions and all
                applicable laws governing digital communications and intellectual property.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">2. Intellectual Property</h2>
              <p>
                All brand marks, 3D visual assets, architectural case studies, and editorial content
                published on this site are the property of {COMPANY.name}. Custom software deliverables
                built for clients are governed by signed Master Services Agreements (MSA) granting full
                client IP ownership upon milestone completion.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-[#061B3A] mb-2">3. Estimates & Proposals</h2>
              <p>
                Interactive estimates generated via our Quote Builder provide indicative investment ranges
                for planning purposes. Binding project timelines and pricing are formalized following a
                joint Discovery Workshop and signed Statement of Work (SOW).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
