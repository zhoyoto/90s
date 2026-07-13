import React from 'react';
import { motion } from 'motion/react';
import { STORES } from '../constants';
import { MapPin, ArrowRight, MessageSquare, Clock } from 'lucide-react';

export default function StoresPage() {
  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-32"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50 mb-6 block underline decoration-accent/20 underline-offset-8">Physical Network</span>
        <h1 className="text-7xl md:text-[12vw] font-display italic tracking-tighter mb-4 leading-none uppercase">The<br />Archives</h1>
      </motion.div>

      <div className="grid grid-cols-1 gap-48">
        {STORES.map((store, idx) => (
          <motion.div
            key={store.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-20 items-center`}
          >
            <div className="w-full md:w-1/2 aspect-[4/3] overflow-hidden border border-accent/10 group relative">
              <img 
                src={store.image} 
                alt={store.name} 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {store.status === 'coming_soon' && (
                <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <Clock className="mx-auto mb-6 text-accent/20" size={48} />
                    <p className="text-[10px] uppercase tracking-[0.8em] font-bold">Establishing</p>
                  </div>
                </div>
              )}
            </div>

            <div className="w-full md:w-1/2 space-y-12">
              <div className="space-y-6">
                 <h2 className="text-5xl md:text-7xl font-display italic text-accent tracking-tighter uppercase leading-none">{store.name}</h2>
                 <p className="flex items-start gap-4 text-accent/60 font-display italic text-lg leading-relaxed">
                   <MapPin size={24} className="shrink-0 mt-1" /> {store.location}
                 </p>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-8 italic">Available Indices:</p>
                <div className="flex flex-wrap gap-4">
                  {store.specialties.map(spec => (
                    <span key={spec} className="px-6 py-2 border border-accent/10 text-[10px] uppercase font-bold tracking-widest italic text-accent/70">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-8 pt-8">
                <a 
                  href={`https://wa.me/${store.whatsapp}`}
                  className="btn-editorial"
                >
                  Direct Inquiry
                </a>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${store.coordinates.lat},${store.coordinates.lng}`}
                  target="_blank"
                  className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent/40 hover:text-accent border-b border-accent/10 transition-all pb-1"
                >
                  Coordinates
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
