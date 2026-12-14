import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Wrench, Package, ArrowRight } from 'lucide-react';

const extras = [
  {
    icon: Package,
    title: 'Full & Partial Packing',
    desc: 'Professional packing and protection for your belongings, tailored to your schedule.',
  },
  {
    icon: ShieldCheck,
    title: 'Fragile & Special Care Handling',
    desc: 'Handling of large or fragile items requiring special equipment, crating, or protective methods.',
  },
  {
    icon: Wrench,
    title: 'Furniture Disassembly & Reassembly',
    desc: 'Careful dismantling and reassembly of beds, wardrobes, and office furniture.',
  },
  {
    icon: Sparkles,
    title: 'Managed Storage Outsourcing',
    desc: 'Flexible short-term and long-term storage where you only pay for the space you use.',
  },
];

export default function AdditionalServicesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-brand-navy text-white py-16">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Everything You Need</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Additional Services</h1>
            <p className="text-gray-300 mt-3 max-w-2xl">
              Everything you need for a smooth, stress-free move across the UK and Europe.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {extras.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-brand-navy mb-2">{item.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{item.desc}</p>
                <Link to="/get-free-quote" className="text-sm font-semibold text-brand-orange hover:underline inline-flex items-center gap-1">
                  Request in Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
