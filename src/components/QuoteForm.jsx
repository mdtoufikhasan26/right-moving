import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function QuoteForm({ title = 'Request Your Free Quote' }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="bg-white text-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-brand-navy">{title}</h2>
        <p className="text-sm text-gray-500 mt-1">
          Takes only 1 minute. Non-binding — decline or negotiate anytime.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Name *</label>
            <input
              type="text"
              required
              placeholder="John"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Surname *</label>
            <input
              type="text"
              required
              placeholder="Doe"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">E-mail *</label>
          <input
            type="email"
            required
            placeholder="john@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm transition"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Moving From</label>
            <input
              type="text"
              placeholder="e.g. London, UK"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Moving To</label>
            <input
              type="text"
              placeholder="e.g. Paris, France"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Service Type</label>
          <select className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none text-sm bg-white transition">
            <option>Local Removals (Homes, Flats &amp; Apartments)</option>
            <option>International Moves (UK &amp; Europe)</option>
            <option>Office &amp; Commercial Removals</option>
            <option>Packing Services</option>
            <option>Storage Services</option>
            <option>Additional Services</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm shadow-lg shadow-brand-orange/30 transition flex items-center justify-center gap-2"
        >
          Get My Free Offer <ArrowRight className="w-4 h-4" />
        </button>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-xs text-brand-darkGreen bg-brand-softGreen p-3 rounded-lg font-medium"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Thank you! Your quote request has been received. Our team will contact you shortly.</span>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
