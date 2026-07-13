import React from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import Marquee from '../components/Marquee';

export default function NewArrivals() {
  const newProducts = PRODUCTS.filter(p => p.newArrival);

  return (
    <div className="pt-32 pb-48 bg-bg text-accent">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50 mb-6 block underline decoration-accent/20 underline-offset-8">Seasonal Intelligence: 01</span>
          <h1 className="text-7xl md:text-[12vw] font-display italic tracking-tighter mb-12 leading-none uppercase">Latest<br />Artifacts</h1>
        </motion.div>
      </div>

      <Marquee text="NEW DROP IS LIVE • ARCHIVAL INTEGRITY • VOGUE • " speed={40} className="bg-accent text-bg border-y border-accent py-4 mb-32" />

      <div className="px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-24">
        {newProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-48">
        <Marquee text="LIMITED QUANTITIES • EDITORIAL CONTROL • " speed={25} direction="right" className="opacity-20" />
      </div>
    </div>
  );
}
