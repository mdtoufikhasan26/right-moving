import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Globe, MessageCircle, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const branches = [
  { name: 'Head Office — Poole', address: 'Unit 2, Innovation Close, Poole, BH12 4QT', phone: '+44 1202 070180' },
  { name: 'London Branch', address: 'Unit 168, 415 High Street, London', phone: '+44 203 883 9929' },
  { name: 'Ireland Branch', address: 'Unit 5, Finnabair Industrial Estate Oriel Hub, Dundalk, A91 NV97', phone: '+353 42 942 4189' },
  { name: 'Malta Branch', address: 'Hardrocks Industrial Park Triq, Burmarrad Naxxar, NXR 6345', phone: '+356 9912 6624' },
];

const partners = [
  { country: 'Italy', name: 'Buoni TransLoco', address: 'Via Bisceglie 89/91, 20152 Milano', web: 'www.buonitrasloco.it' },
  { country: 'Germany', name: 'Gute Umzugshelfer', address: 'Landsberger Allee 321, 13055 Berlin', web: 'www.guteUmzugshelfer.de' },
  { country: 'Spain', name: 'Buenas Mudanzas', address: 'Pol. Ind. la Polvorista, Calle Alguazas, 23C, 30500 Murcia', web: 'www.buenasmudanzas.es' },
  { country: 'France', name: 'Bons Demenageurs', address: 'Rue Jean Lantier, Paris, 75001', web: 'www.bonsdemenageurs.fr' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-gray-300 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Row: Brand, Quick Links, Branches */}
        <div className="grid lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand & Legal */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="dark" />
            <p className="text-sm text-gray-400 leading-relaxed">
              House removals, International removals, Packing &amp; managed storage across the UK and Europe — handled by one experienced team.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/get-free-quote"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-semibold transition"
              >
                Get Free Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://wa.me/441202070180"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-brand-green" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About us', to: '/about-us' },
                { label: 'Moving Services', to: '/services' },
                { label: 'Additional Services', to: '/additional-services' },
                { label: 'Our Vans', to: '/our-vans' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contact us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-brand-orange transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Our Branches</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {branches.map((b) => (
                <div key={b.name} className="bg-white/5 rounded-xl p-4 border border-white/5 space-y-1.5">
                  <p className="font-semibold text-white text-xs">{b.name}</p>
                  <p className="text-[11px] text-gray-400 leading-relaxed flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                    <span>{b.address}</span>
                  </p>
                  <a
                    href={`tel:${b.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:underline pt-0.5"
                  >
                    <Phone className="w-3 h-3" />
                    {b.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Row: Trusted Partners in Europe */}
        <div className="py-10 border-b border-white/10">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">
            Trusted Partners in Europe
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((p) => (
              <div key={p.country} className="bg-white/5 rounded-xl p-4 border border-white/5 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                  {p.country}
                </span>
                <p className="font-semibold text-white text-xs">{p.name}</p>
                <p className="text-[11px] text-gray-400 leading-relaxed">{p.address}</p>
                <a
                  href={`https://${p.web}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-brand-orange hover:underline pt-1"
                >
                  <Globe className="w-3 h-3" />
                  {p.web}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>RIGHT MOVING Design 2020-2026. All rights reserved.</p>
          <p className="text-center md:text-right">
            <span className="text-gray-400">JD MOVE AND DISTRIBUTION LTD</span> · Company No: 12418265 · VAT: GB 382437091
          </p>
        </div>
      </div>
    </footer>
  );
}
