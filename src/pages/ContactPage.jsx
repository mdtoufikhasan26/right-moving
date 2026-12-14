import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Globe, MessageCircle } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

const branches = [
  { name: 'Head Office — Poole', address: 'Unit 2, Innovation Close, Poole, BH12 4QT', phone: '+44 1202 070180' },
  { name: 'Branch in London', address: 'Unit 168, 415 High Street, London', phone: '+44 203 883 9929' },
  { name: 'Branch in Ireland', address: 'Unit 5, Finnabair Industrial Estate Oriel Hub, Dundalk, A91 NV97, Republic Of Ireland', phone: '+353 42 942 4189' },
  { name: 'Branch in Malta', address: 'Hardrocks Industrial Park Triq, Burmarrad Naxxar, NXR 6345, Malta', phone: '+356 9912 6624' },
];

const partners = [
  { country: 'Italy', name: 'Buoni TransLoco', address: 'Via Bisceglie 89/91, 20152 Milano', web: 'www.buonitrasloco.it' },
  { country: 'Germany', name: 'Gute Umzugshelfer', address: 'Landsberger Allee 321, 13055 Berlin', web: 'www.guteUmzugshelfer.de' },
  { country: 'Spain', name: 'Buenas Mudanzas', address: 'Pol. Ind. la Polvorista, Calle Alguazas, 23C, Aledo, 30500 Murcia', web: 'www.buenasmudanzas.es' },
  { country: 'France', name: 'Bons Demenageurs', address: 'Rue Jean Lantier, Paris, 75001', web: 'www.bonsdemenageurs.fr' },
];

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-brand-navy text-white py-16">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Get In Touch</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Contact Us</h1>
            <p className="text-gray-300 mt-3 max-w-2xl">
              Reach out to our UK, Ireland, or Malta branches, or connect with our trusted European partners.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-navy mb-4">Our Branches</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {branches.map((b) => (
                <div key={b.name} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-2 text-sm">
                  <h3 className="font-bold text-brand-navy">{b.name}</h3>
                  <p className="text-gray-600 text-xs flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                    {b.address}
                  </p>
                  <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="text-brand-orange font-semibold text-xs flex items-center gap-1.5 hover:underline">
                    <Phone className="w-3.5 h-3.5" />
                    {b.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-brand-navy mb-4">Trusted Partners in Europe</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {partners.map((p) => (
                <div key={p.country} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-1.5 text-xs">
                  <span className="text-brand-orange font-bold uppercase">{p.country}</span>
                  <h3 className="font-bold text-brand-navy text-sm">{p.name}</h3>
                  <p className="text-gray-600">{p.address}</p>
                  <a href={`https://${p.web}`} target="_blank" rel="noopener noreferrer" className="text-brand-orange font-semibold inline-flex items-center gap-1 hover:underline">
                    <Globe className="w-3.5 h-3.5" /> {p.web}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/441202070180"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-green text-brand-navy font-bold text-sm hover:opacity-90 transition"
          >
            <MessageCircle className="w-5 h-5" />
            Chat with us on WhatsApp
          </a>
        </div>

        <div className="lg:col-span-5">
          <QuoteForm title="Send Us a Message" />
        </div>
      </section>
    </div>
  );
}
