import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({ eyebrow, title, subtitle, breadcrumbs = [], children }) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 bg-[#061B3A] text-white overflow-hidden">
      {/* Background gradients & tech grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[520px] rounded-full bg-[#087CF0]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[480px] h-[360px] rounded-full bg-[#168BFF]/16 blur-[110px]"
      />
      <div className="absolute inset-0 bg-tech-grid-dark opacity-80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#B8E2FF]/75 mb-5">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-[#B8E2FF]/25 text-xs font-mono uppercase tracking-[0.2em] text-[#B8E2FF] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF] animate-pulse" />
              {eyebrow}
            </div>
          )}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.08] text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-[#B8E2FF]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
