import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, PackageCheck, Globe, Building2, Warehouse, ArrowRight, MapPin, Check } from 'lucide-react';

const servicesList = [
  {
    icon: Home,
    badge: 'Residential',
    title: 'Local Removals',
    desc: 'Reliable removals for homes, flats and apartments. Whether you are moving down the street or across the city, our experienced team handles every item with care.',
    points: ['Homes, flats & apartments', 'Careful loading & unloading', 'Flexible scheduling'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: PackageCheck,
    badge: 'Protection',
    title: 'Packing Services',
    desc: 'Professional packing and protection for your belongings. We use high-quality materials and special methods for fragile, bulky, or high-value items.',
    points: ['Full & partial packing', 'Fragile & special-care items', 'Quality boxes & wrapping'],
    image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Globe,
    badge: 'UK & Europe',
    title: 'International Moves',
    desc: 'Stress-free moving across the UK and Europe. Supported by our branches in Ireland and Malta and trusted partners in Italy, Germany, Spain, and France.',
    points: ['Door-to-door European moves', 'Trusted EU partner network', 'Dedicated customs & route planning'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Building2,
    badge: 'Commercial',
    title: 'Office & Commercial Removals',
    desc: 'Professional relocation for businesses of all sizes. We plan and execute commercial moves efficiently to minimize downtime.',
    points: ['Minimal business downtime', 'IT & office furniture handling', 'Weekend & out-of-hours moves'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Warehouse,
    badge: '8 Locations',
    title: 'Managed Storage Services',
    desc: 'Pay only for the space you take up with the added bonus that your stock is managed for you across 8 UK & European locations.',
    points: ['Pay only for space used', 'Fully managed on your behalf', 'Short & long-term options'],
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1600&q=80"
          alt="Moving & Relocation Services"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Our Services</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Moving &amp; Relocation Services</h1>
            <p className="text-gray-300 mt-4 text-base sm:text-lg leading-relaxed">
              Every move is different. From planning and packing to transportation and managed storage, our experienced team handles it all across the UK and Europe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Alternating Service Showcase */}
      <section className="py-20 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {servicesList.map((s, i) => {
          const Icon = s.icon;
          const isReversed = i % 2 === 1;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                isReversed ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[16/10] bg-gray-100">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-bold text-brand-navy shadow-sm">
                    {s.badge}
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-extrabold text-brand-navy">{s.title}</h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{s.desc}</p>
                <ul className="space-y-2.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                      <Check className="w-4 h-4 text-brand-orange shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to="/get-free-quote"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-sm transition shadow-md shadow-brand-orange/20"
                  >
                    Get Free Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* 8 Storage Locations */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Storage Network</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-2">Our 8 Storage Locations</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            {[
              'Poole — Head Quarter',
              'London Feltham (Heathrow)',
              'Manchester City',
              'Belfast — Northern Ireland',
              'Paris',
              'Berlin',
              'Barcelona',
              'Kopenhagen',
            ].map((loc) => (
              <div key={loc} className="flex items-center gap-2.5 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm font-semibold text-brand-navy">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                {loc}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
