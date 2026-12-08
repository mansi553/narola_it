import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, Globe2, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY, SERVICES } from '../data/siteData';

export function Footer() {
  return (
    <footer className="relative bg-[#061B3A] text-white overflow-hidden border-t border-[#B8E2FF]/12">
      {/* Atmospheric background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#087CF0]/18 blur-[120px]"
      />
      <div className="bg-tech-grid-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block">
                <BrandLogo dark size="lg" showTagline />
              </Link>
              <p className="text-sm text-[#B8E2FF]/80 leading-relaxed max-w-sm">
                Engineering intelligent software platforms, autonomous AI systems, and spatial 3D digital
                experiences for forward-thinking enterprises worldwide.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/8 border border-[#B8E2FF]/20 text-[#B8E2FF]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#168BFF]" />
                  ISO 27001 Aligned
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/8 border border-[#B8E2FF]/20 text-[#B8E2FF]">
                  <Globe2 className="w-3.5 h-3.5 text-[#168BFF]" />
                  Global Delivery
                </span>
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">Company</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-[#B8E2FF] transition-colors">About Us</Link></li>
                <li><Link to="/process" className="hover:text-[#B8E2FF] transition-colors">Our Process</Link></li>
                <li><Link to="/tech-stack" className="hover:text-[#B8E2FF] transition-colors">Technology Stack</Link></li>
                <li><Link to="/portfolio" className="hover:text-[#B8E2FF] transition-colors">Portfolio</Link></li>
                <li><Link to="/case-studies" className="hover:text-[#B8E2FF] transition-colors">Case Studies</Link></li>
                <li><Link to="/insights" className="hover:text-[#B8E2FF] transition-colors">Insights & Blog</Link></li>
                <li><Link to="/careers" className="hover:text-[#B8E2FF] transition-colors">Careers</Link></li>
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">Capabilities</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#B8E2FF] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/industries" className="hover:text-[#B8E2FF] transition-colors font-medium text-[#B8E2FF]">
                    Industries We Serve →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Action Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF]">Connect</h3>
              <div className="space-y-3 text-sm text-white/75">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#168BFF] mt-0.5 shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#168BFF] mt-0.5 shrink-0" />
                  <span>{COMPANY.phone}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#168BFF] mt-0.5 shrink-0" />
                  <span>{COMPANY.headquarters}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#087CF0] to-[#168BFF] text-white hover:shadow-[0_0_24px_rgba(22,139,255,0.6)] transition-all"
                >
                  Get a Quote
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border border-white/20 text-white/90 hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-[#B8E2FF] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-[#B8E2FF] transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/contact" className="hover:text-[#B8E2FF] transition-colors">
                Security & Trust
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
