import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

const posts = [
  {
    title: 'How to Prepare for an International Move Between the UK and Europe',
    date: 'Moving Guides',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Planning, customs, packing fragile items, and choosing the right vehicle for a smooth European relocation.',
  },
  {
    title: 'What Affects the Pricing of Removals?',
    date: 'Pricing Tips',
    image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Understand how volume, distance, property access, and moving season impact your removal quote.',
  },
  {
    title: 'Managed Storage vs. Self Storage: Which is Right for You?',
    date: 'Storage Advice',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Why outsourcing your storage means you only pay for the space you take up without the travel.',
  },
];

export default function BlogPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-brand-navy text-white py-16">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Resources</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Blog &amp; Moving Tips</h1>
            <p className="text-gray-300 mt-3 max-w-2xl">
              Helpful advice for local UK moves, international relocations, packing, and storage.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-orange mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </div>
                <h2 className="text-xl font-bold text-brand-navy mb-3">{post.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{post.excerpt}</p>
                <Link to="/get-free-quote" className="text-sm font-semibold text-brand-orange hover:underline inline-flex items-center gap-1">
                  Get a Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
