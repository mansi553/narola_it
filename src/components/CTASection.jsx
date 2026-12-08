import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { NarolaLogoMark } from './BrandLogo';

export function CTASection({
  eyebrow = 'START YOUR NEXT BUILD',
  title = 'Ready to Architect What’s Next?',
  subtitle = 'Partner with Narola Infotech’s senior product engineers, AI specialists, and 3D creative technologists to ship software that defines your category.',
}) {
  return (
    <section className="py-20 bg-[#F5F9FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061B3A] via-[#092857] to-[#087CF0] p-8 sm:p-14 text-white shadow-[0_30px_80px_-20px_rgba(6,27,58,0.45)]">
          <div className="absolute inset-0 bg-tech-grid-dark opacity-50" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#B8E2FF]/20 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">
                <Sparkles className="w-3.5 h-3.5 text-[#168BFF]" />
                {eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight">
                {title}
              </h2>
              <p className="text-[#B8E2FF]/85 text-base sm:text-lg leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-4 shrink-0">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#061B3A] font-semibold text-sm hover:bg-[#B8E2FF] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.35)] hover:-translate-y-0.5"
              >
                <span>Get a Custom Quote</span>
                <ArrowRight className="w-4 h-4 text-[#087CF0]" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
              >
                <span>Schedule Architecture Call</span>
              </Link>
            </div>
          </div>

          <div className="hidden xl:block absolute right-10 top-6 opacity-20 pointer-events-none">
            <NarolaLogoMark className="w-20 h-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
