import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Shield, Globe2, Award, Users, Truck, ArrowRight } from 'lucide-react';

const stats = [
  { label: 'Branches (UK, Ireland & Malta)', value: '4' },
  { label: 'European Storage Locations', value: '8' },
  { label: 'Trusted EU Partners', value: '4+' },
  { label: 'Quote Turnaround', value: '1 Min' },
];

const values = [
  {
    icon: Users,
    title: 'Experienced Removal Team',
    desc: 'Trained, uniformed professionals who treat your belongings with the utmost care from packing to unloading.',
  },
  {
    icon: Globe2,
    title: 'UK & European Coverage',
    desc: 'Seamless local UK moves and international relocations across Ireland, Malta, Italy, Germany, Spain, and France.',
  },
  {
    icon: Truck,
    title: 'Flexible Vehicle Options',
    desc: 'From compact city vans for flats to Luton box vans and long-haul European transport.',
  },
  {
    icon: Award,
    title: 'Transparent & Non-Binding',
    desc: 'Free, no-obligation quotes in 1 minute. You can decline or negotiate our offer anytime.',
  },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy text-white py-16 lg:py-20">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">About Right Moving</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Moving Made Simple Across the UK &amp; Europe</h1>
            <p className="text-gray-300 mt-4 text-base sm:text-lg leading-relaxed">
              Operated by <strong>JD MOVE AND DISTRIBUTION LTD</strong>, Right Moving delivers reliable house removals, international relocations, professional packing, and managed storage — all handled by one experienced team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-orange">{s.value}</div>
              <div className="text-xs sm:text-sm font-medium text-gray-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Legal */}
      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Who We Are</span>
            <h2 className="text-3xl font-extrabold text-brand-navy">Why Choose Right Moving?</h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Every move is different. That's why we offer a range of services designed to make moving home or relocating your business easier. Whether you're moving locally, travelling across the UK or relocating to Europe, our experienced team can help with the planning, packing, transportation and storage you need.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                'Experienced removal team',
                'UK & European removals',
                'Reliable and professional service',
                'Flexible vehicle options',
                'Residential & commercial moves',
                'Free, no-obligation quotes',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-gray-800 bg-gray-50 p-3.5 rounded-xl">
                  <Check className="w-4 h-4 text-brand-orange shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-navy text-white rounded-3xl p-8 space-y-4 text-sm">
            <div className="flex items-center gap-3 font-bold text-lg text-brand-orange">
              <Shield className="w-6 h-6" />
              Company &amp; Legal Details
            </div>
            <p><strong className="text-gray-300">Legal Name:</strong> JD MOVE AND DISTRIBUTION LTD</p>
            <p><strong className="text-gray-300">Company Number:</strong> 12418265</p>
            <p><strong className="text-gray-300">VAT Number:</strong> GB 382437091</p>
            <p><strong className="text-gray-300">Head Office:</strong> Unit 2, Innovation Close, Poole, BH12 4QT</p>
            <div className="pt-4">
              <Link
                to="/get-free-quote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-sm transition"
              >
                Get Your Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-brand-navy">Our Commitment to Every Move</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-brand-navy mb-2">{v.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
