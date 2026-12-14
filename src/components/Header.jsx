import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors hover:text-brand-orange ${
      isActive ? 'text-brand-orange font-semibold' : 'text-gray-700'
    }`;

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-brand-navy text-gray-300 text-xs py-2 border-b border-white/10">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a href="tel:+441202070180" className="hover:text-brand-orange transition flex items-center gap-1.5 whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span className="sm:hidden">+44 1202 070180</span>
              <span className="hidden sm:inline">Poole HQ: +44 1202 070180</span>
            </a>
            <a href="tel:+442038839929" className="hover:text-brand-orange transition hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>London: +44 203 883 9929</span>
            </a>
            <a href="tel:+353429424189" className="hover:text-brand-orange transition hidden md:inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-orange" />
              <span>Ireland: +353 42 942 4189</span>
            </a>
            <a href="tel:+35699126624" className="hover:text-brand-orange transition hidden lg:inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-orange" />
              <span>Malta: +356 9912 6624</span>
            </a>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/get-free-quote" className="hidden sm:inline text-brand-orange font-medium hover:underline">
              1-Minute Free Quote
            </Link>
            <a
              href="https://wa.me/441202070180"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-brand-green/15 text-brand-green px-2.5 py-0.5 rounded-full font-medium hover:bg-brand-green/25 transition whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about-us" className={navLinkClass}>
                About us
              </NavLink>

              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-brand-orange transition py-2">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
                    >
                      <Link
                        to="/services"
                        className="block px-4 py-2.5 hover:bg-orange-50 hover:text-brand-orange transition"
                      >
                        Moving &amp; Relocation Services
                      </Link>
                      <Link
                        to="/additional-services"
                        className="block px-4 py-2.5 hover:bg-orange-50 hover:text-brand-orange transition"
                      >
                        Additional Services
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink to="/our-vans" className={navLinkClass}>
                Our Vans
              </NavLink>
              <NavLink to="/blog" className={navLinkClass}>
                Blog
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact us
              </NavLink>
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/get-free-quote"
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-orange text-white text-sm font-semibold shadow-md shadow-brand-orange/25 hover:bg-brand-orangeHover transition"
              >
                Get Free Quote
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2 text-sm font-medium"
            >
              <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Home</Link>
              <Link to="/about-us" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">About us</Link>
              <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Moving &amp; Relocation Services</Link>
              <Link to="/additional-services" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Additional Services</Link>
              <Link to="/our-vans" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Our Vans</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Blog</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-brand-orange">Contact us</Link>
              <Link
                to="/get-free-quote"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-2.5 mt-2 rounded-xl bg-brand-orange text-white font-semibold"
              >
                Get Free Quote
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
