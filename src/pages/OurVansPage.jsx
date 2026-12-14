import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, Check, ArrowRight } from 'lucide-react';

const vans = [
  {
    name: 'Compact City Van',
    ideal: 'Studio flats, single-room moves & small deliveries',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
    features: ['Easy city & narrow-street access', 'Quick loading & unloading', 'Ideal for local UK moves'],
  },
  {
    name: 'Long Wheelbase (LWB) Van',
    ideal: '1–2 bedroom flats & small office relocations',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    features: ['Generous load length', 'Protective blankets & straps included', 'Flexible UK & Ireland routes'],
  },
  {
    name: 'Luton Box Van (Tail Lift)',
    ideal: '2–3 bedroom houses & heavy furniture',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    features: ['Hydraulic tail lift for heavy items', 'High-volume box body', 'Perfect for residential moves'],
  },
  {
    name: 'European Long-Haul Fleet',
    ideal: 'Full house & commercial international moves',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80',
    features: ['UK to Europe & Europe to UK', 'GPS tracked & fully insured', 'Dedicated experienced crew'],
  },
];

export default function OurVansPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-brand-navy text-white py-16">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Our Fleet</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Our Vans</h1>
            <p className="text-gray-300 mt-3 max-w-2xl">
              Flexible vehicle options for local UK removals, commercial relocations, and international European moves.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
        {vans.map((van, idx) => (
          <motion.div
            key={van.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <img src={van.image} alt={van.name} className="w-full h-52 object-cover" />
              <div className="p-8">
                <h2 className="text-2xl font-bold text-brand-navy">{van.name}</h2>
                <p className="text-sm text-brand-orange font-medium mt-1 mb-4">{van.ideal}</p>
                <ul className="space-y-2.5 text-sm text-gray-600 mb-6">
                  {van.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-orange shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/get-free-quote"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-brand-orange text-white font-semibold text-sm transition"
                >
                  Book This Van <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
