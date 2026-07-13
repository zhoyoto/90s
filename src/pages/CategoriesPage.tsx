import React from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-24"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50 mb-6 block">Classification System</span>
        <h1 className="text-7xl md:text-[10vw] font-display italic tracking-tighter mb-4 uppercase">Archive<br />Series</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.8 }}
            className="group relative aspect-[3/4] overflow-hidden border border-accent/10 hover:border-accent/30 transition-all duration-700"
          >
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-cover grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent flex flex-col justify-end p-10">
              <h2 className="text-5xl font-display italic text-accent mb-6 tracking-tighter uppercase group-hover:pl-4 transition-all duration-500">{category.name}</h2>
              
              <div className="flex flex-wrap gap-3 mb-10">
                {category.subcategories?.map(sub => (
                  <span key={sub} className="text-[8px] uppercase font-bold tracking-widest px-3 py-1 border border-accent/20 text-accent/60 italic">
                    {sub}
                  </span>
                ))}
              </div>

              <Link to="/shop" className="btn-editorial w-fit">
                Explore Series
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
