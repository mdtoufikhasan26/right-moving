import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  PackageCheck,
  Globe,
  Building2,
  Warehouse,
  Sparkles,
  Check,
  MessageCircle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const services = [
  {
    icon: Home,
    title: 'Local Removals',
    desc: 'Reliable removals for homes, flats and apartments. Careful handling from start to finish.',
    link: '/services',
    cta: 'View Moving Services',
  },
  {
    icon: PackageCheck,
    title: 'Packing Services',
    desc: 'Professional packing and protection for your belongings, including fragile and large items.',
    link: '/services',
    cta: 'View Moving Services',
  },
  {
    icon: Globe,
    title: 'International Moves',
    desc: 'Stress-free moving across the UK and Europe with our trusted European partner network.',
    link: '/services',
    cta: 'View Moving Services',
  },
  {
    icon: Building2,
    title: 'Office & Commercial Removals',
    desc: 'Professional relocation for businesses of all sizes with minimal downtime.',
    link: '/services',
    cta: 'View Moving Services',
  },
  {
    icon: Warehouse,
    title: 'Managed Storage Services',
    desc: 'Pay only for the space you take up across 8 UK & European locations. We manage it for you.',
    link: '#storage',
    cta: 'View Locations',
  },
  {
    icon: Sparkles,
    title: 'Additional Services',
    desc: 'Everything you need for a smooth move, tailored to your exact requirements.',
    link: '/additional-services',
    cta: 'View All Additional Services',
  },
];

const storageLocations = [
  '1. Poole — Head Quarter',
  '2. London Feltham (Heathrow Airport)',
  '3. Manchester City',
  '4. Belfast — Northern Ireland',
  '5. Paris',
  '6. Berlin',
  '7. Barcelona',
  '8. Kopenhagen',
];

const pricingFactors = [
  'Volume of belongings that you would like to move',
  'Distance between your old and new homes',
  'Ease of access to your properties',
  'Time and moving season',
  'Additional services provided such as packing',
  'Items that require special care and protection',
  'Handling of large or fragile items, requiring special equipment or methods',
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Right Moving UK and Europe Removals"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-brand-navy/85 to-slate-900/90" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />

        <div className="relative max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-brand-orange">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                UK &amp; European Removals Specialists
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                Moving Home? Get Your <span className="text-brand-orange">Free No-Obligation</span> Removal Quote Today
              </h1>
              <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
                House removals, International removals, Packing &amp; storage — handled by one experienced team. Whether you're moving locally, across the UK, or relocating to Europe, we make moving simple.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                {['Experienced Team', 'UK & Europe', '1-Min Non-Binding Quote'].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-gray-200">
                    <span className="w-6 h-6 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition border border-white/15 flex items-center gap-2"
                >
                  Explore Services <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/441202070180"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-brand-green text-brand-navy font-semibold text-sm hover:opacity-90 transition flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Moving Made Simple & Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Moving Made Simple</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">Moving &amp; Relocation Services</h2>
            <p className="text-gray-600 mt-3 text-base">
              Every move is different. Whether you're moving locally, travelling across the UK or relocating to Europe, our experienced team can help with the planning, packing, transportation and storage you need.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-5 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                  {s.link.startsWith('#') ? (
                    <a href={s.link} className="text-sm font-semibold text-brand-orange hover:underline inline-flex items-center gap-1">
                      {s.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link to={s.link} className="text-sm font-semibold text-brand-orange hover:underline inline-flex items-center gap-1">
                      {s.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Right Moving & Our Vans */}
      <section className="py-20 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Why Choose Right Moving?</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2 mb-6">Trusted Across the UK &amp; Europe</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Experienced removal team',
                  'UK & European removals',
                  'Reliable and professional service',
                  'Flexible vehicle options',
                  'Residential & commercial moves',
                  'Free, no-obligation quotes',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <Check className="w-5 h-5 text-brand-orange shrink-0" />
                    <span className="font-medium text-sm text-gray-800">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-brand-navy text-white rounded-3xl overflow-hidden relative"
            >
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
                alt="Right Moving Fleet"
                className="w-full h-52 object-cover"
              />
              <div className="p-8 sm:p-10 relative">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Our Fleet</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-4">Flexible Vehicle Options for Any Move</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  From compact city vans for flats and apartments to large Lutons and European transport vehicles for full house or commercial relocations — we have the right van for your move.
                </p>
                <Link
                  to="/our-vans"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-sm transition"
                >
                  View All Our Vans <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Managed Storage Locations */}
      <section id="storage" className="py-20 bg-gray-50">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Storage Services</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">Managed Storage Across UK &amp; Europe</h2>
            <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
              Outsourcing your storage means you only pay for the space you take up, with the added bonus that your stock is managed for you. Rather than travelling to self-storage units, outsource your storage to Right Moving — we manage it as our own on your behalf.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {storageLocations.map((loc) => (
              <div key={loc} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 font-semibold text-brand-navy text-sm">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing of Removals */}
      <section className="py-20 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Transparent Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">Pricing of Removals</h2>
            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              Removal costs vary depending on your moving situation. Here is what we consider when preparing your best offer:
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            {pricingFactors.map((factor) => (
              <div key={factor} className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                {factor}
              </div>
            ))}
            <div className="p-5 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 font-semibold text-brand-navy">
              100% Non-binding quote — decline or negotiate anytime
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Move CTA */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold">Ready to Move?</h2>
            <p className="text-white/90 mt-1">Tell us about your move and we'll take care of the rest.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/get-free-quote" className="px-7 py-3.5 rounded-xl bg-brand-navy text-white font-bold text-sm hover:bg-brand-charcoal transition shadow-lg">
              Get Free Quote
            </Link>
            <a
              href="https://wa.me/441202070180"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl bg-white text-brand-navy font-bold text-sm hover:bg-gray-100 transition shadow-lg flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-brand-green" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
