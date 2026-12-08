import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Cpu,
  Layers,
  Workflow,
  Briefcase,
  Sparkles,
  FolderGit2,
  BookOpen,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../data/siteData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const isDarkHeroRoute = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement?.scrollTop || 0,
        document.body?.scrollTop || 0
      );
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const navIsDarkText = scrolled || !isDarkHeroRoute;

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 inline-flex items-center gap-1 rounded-full ${
      navIsDarkText
        ? isActive
          ? 'text-[#087CF0] bg-[#087CF0]/8'
          : 'text-[#061B3A]/85 hover:text-[#087CF0] hover:bg-[#087CF0]/6'
        : isActive
        ? 'text-white bg-white/15'
        : 'text-white/85 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transform-gpu transition-colors duration-200 ${
        scrolled
          ? 'py-2.5 bg-white/92 backdrop-blur-xl border-b border-[#087CF0]/15 shadow-[0_10px_35px_-15px_rgba(6,27,58,0.18)]'
          : isDarkHeroRoute
          ? 'py-4 bg-transparent border-b border-transparent'
          : 'py-3.5 bg-white/90 backdrop-blur-lg border-b border-[#087CF0]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Company Logo */}
        <Link to="/" className="shrink-0 focus:outline-none">
          <BrandLogo dark={!navIsDarkText} size="md" />
        </Link>

        {/* Center: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <NavLink to="/services" className={navLinkClass}>
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px]"
                >
                  <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-[#087CF0]/15 shadow-[0_28px_70px_-15px_rgba(6,27,58,0.22)] p-4">
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="group p-3 rounded-xl hover:bg-[#F5F9FF] transition-colors flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#061B3A] group-hover:text-[#087CF0] transition-colors">
                              {service.title}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#087CF0] opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <span className="text-xs text-[#061B3A]/60 line-clamp-1">
                            {service.shortDesc}
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#087CF0]/10 flex items-center justify-between px-2">
                      <div className="flex items-center gap-4">
                        <Link
                          to="/process"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061B3A]/80 hover:text-[#087CF0]"
                        >
                          <Workflow className="w-3.5 h-3.5 text-[#087CF0]" />
                          Our Process
                        </Link>
                        <Link
                          to="/tech-stack"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061B3A]/80 hover:text-[#087CF0]"
                        >
                          <Cpu className="w-3.5 h-3.5 text-[#087CF0]" />
                          Technology Stack
                        </Link>
                      </div>
                      <Link
                        to="/services"
                        className="text-xs font-semibold text-[#087CF0] hover:underline"
                      >
                        All Services →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/industries" className={navLinkClass}>
            Industries
          </NavLink>

          {/* Portfolio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('portfolio')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <NavLink to="/portfolio" className={navLinkClass}>
              <span>Portfolio</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'portfolio' ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            <AnimatePresence>
              {openDropdown === 'portfolio' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-3 w-64"
                >
                  <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-[#087CF0]/15 shadow-[0_24px_60px_-15px_rgba(6,27,58,0.2)] p-2">
                    <Link
                      to="/portfolio"
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F9FF] transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4 text-[#087CF0] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-[#061B3A]">Our Work</div>
                        <div className="text-xs text-[#061B3A]/60">Featured product builds</div>
                      </div>
                    </Link>
                    <Link
                      to="/case-studies"
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F9FF] transition-colors"
                    >
                      <Layers className="w-4 h-4 text-[#087CF0] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-[#061B3A]">Case Studies</div>
                        <div className="text-xs text-[#061B3A]/60">Architecture & ROI deep dives</div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Insights Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('insights')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <NavLink to="/insights" className={navLinkClass}>
              <span>Insights</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'insights' ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            <AnimatePresence>
              {openDropdown === 'insights' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-3 w-64"
                >
                  <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-[#087CF0]/15 shadow-[0_24px_60px_-15px_rgba(6,27,58,0.2)] p-2">
                    <Link
                      to="/insights"
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F9FF] transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-[#087CF0] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-[#061B3A]">Blog & Insights</div>
                        <div className="text-xs text-[#061B3A]/60">Engineering & AI research</div>
                      </div>
                    </Link>
                    <Link
                      to="/careers"
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F9FF] transition-colors"
                    >
                      <Briefcase className="w-4 h-4 text-[#087CF0] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-[#061B3A]">Careers</div>
                        <div className="text-xs text-[#061B3A]/60">Join our global pods</div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right: CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/quote"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#087CF0] to-[#168BFF] hover:from-[#168BFF] hover:to-[#087CF0] shadow-[0_10px_28px_-6px_rgba(8,124,240,0.55)] hover:shadow-[0_14px_32px_-4px_rgba(22,139,255,0.7)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Get a Quote</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`lg:hidden p-2.5 rounded-xl border transition-colors ${
              navIsDarkText
                ? 'border-[#087CF0]/20 text-[#061B3A] bg-white/70 hover:bg-[#F5F9FF]'
                : 'border-white/20 text-white bg-white/10 hover:bg-white/20'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-2xl border-b border-[#087CF0]/15 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Services' },
                { to: '/industries', label: 'Industries' },
                { to: '/portfolio', label: 'Portfolio / Our Work' },
                { to: '/case-studies', label: 'Case Studies' },
                { to: '/process', label: 'Our Process' },
                { to: '/tech-stack', label: 'Technology Stack' },
                { to: '/insights', label: 'Blog / Insights' },
                { to: '/careers', label: 'Careers' },
                { to: '/contact', label: 'Contact Us' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#061B3A] hover:bg-[#F5F9FF] hover:text-[#087CF0] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/quote"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#087CF0] to-[#168BFF]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get a Quote</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
