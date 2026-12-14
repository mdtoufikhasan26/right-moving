import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does it take to get a removal quote?',
    a: 'Our quote request takes only 1 minute to complete. It is 100% free and non-binding, meaning if you are not satisfied with the quote, you can decline the offer or negotiate it.',
  },
  {
    q: 'Do you handle both local UK moves and international European moves?',
    a: 'Yes! We handle local removals for homes, flats, and apartments across the UK, as well as stress-free international moves across Europe through our branches in Ireland and Malta and trusted partners in Italy, Germany, Spain, and France.',
  },
  {
    q: 'What affects the pricing of my removal?',
    a: 'Removal costs depend on the volume of belongings, distance between properties, ease of access, moving season, additional services like packing, and any large or fragile items requiring special care and equipment.',
  },
  {
    q: 'How does your Managed Storage service work?',
    a: 'Unlike traditional self-storage where you have to travel back and forth, we manage your storage for you and you only pay for the space you take up. We have 8 storage locations across the UK and Europe including Poole, London Feltham (Heathrow), Manchester, Belfast, Paris, Berlin, Barcelona, and Kopenhagen.',
  },
  {
    q: 'Do you provide packing materials and packing services?',
    a: 'Yes, our experienced team offers full and partial packing services, using professional protective materials and special handling methods for fragile or valuable items.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Got Questions?</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mt-2">Frequently Asked Questions</h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            Everything you need to know about our UK &amp; European removals, packing, pricing, and storage.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-brand-navy hover:text-brand-orange transition"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-brand-orange transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
