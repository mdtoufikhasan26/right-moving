import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function GetFreeQuotePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-brand-navy text-white py-16">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">1-Minute Request</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Get Your Free No-Obligation Quote</h1>
            <p className="text-gray-300 mt-3 max-w-2xl">
              Complete our form, send a quote request and receive our best offer. Non-binding — decline or negotiate anytime.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <QuoteForm />
        </div>
        <div className="lg:col-span-5 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-brand-navy">What Determines Your Quote?</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            {[
              'The volume of belongings you would like to move',
              'The distance between your old and new homes',
              'Ease of access to your properties',
              'Time and moving season',
              'Additional services provided such as packing',
              'Items that require special care and protection',
              'Handling of large or fragile items',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
