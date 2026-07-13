import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin, MessageSquare, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import ProductCard from '../components/ProductCard';
import Marquee from '../components/Marquee';
import { PRODUCTS, STORES } from '../constants';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const sectionRef = useRef(null);
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const textSlide = useTransform(sectionProgress, [0, 1], [0, -100]);

  return (
    <div className="bg-bg text-accent">
      {/* Editorial Hero Section */}
      <section ref={heroRef} className="relative h-[110vh] flex flex-col items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://plain-apac-prod-public.komododecks.com/202604/30/H1HgngpaipFGlKqTX8OK/image.png?auto=format&fit=crop&q=80&w=2000" 
            alt="90's Vogue Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/20 via-transparent to-bg/80" />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.span 
              initial={{ opacity: 0, tracking: '0.2em' }}
              animate={{ opacity: 1, tracking: '0.8em' }}
              transition={{ duration: 2, delay: 0.5 }}
              className="text-accent text-[10px] md:text-xs uppercase font-bold mb-8"
            >
              Reimagined Street Luxury
            </motion.span>
            <h1 className="text-8xl md:text-[18vw] font-display italic text-accent leading-none tracking-[-0.05em] mb-12 mix-blend-difference">
              90’s Vogue
            </h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <Link to="/shop">
                <button className="btn-editorial bg-accent text-bg hover:bg-transparent hover:text-accent border border-accent">
                  Explore Collection
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-20 bg-accent/30" />
        </motion.div>
      </section>

      {/* Narrative Marquee */}
      <Marquee text="90'S VOGUE • TIMELESS ENERGY • STREET LUXURY • EDITORIAL ARCHIVE • 90'S VOGUE • " speed={30} className="bg-accent text-bg border-y border-accent py-4" />

      {/* Collection Grid */}
      <section ref={sectionRef} className="py-48 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1.2 }}
             className="max-w-2xl"
          >
            <h2 className="text-6xl md:text-9xl font-display italic leading-[0.85] mb-8 tracking-tighter">New<br />Arrivals</h2>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed tracking-tight max-w-md italic">
              A curated selection of archival silhouettes reimagined for the modern era. Bold shapes, premium textures, and undeniable 90's energy.
            </p>
          </motion.div>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.5 }}
          >
            <Link to="/shop" className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.5em] hover:opacity-70 transition-opacity underline underline-offset-8 decoration-accent/10">
              View All Series <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-12 md:gap-y-24">
          {featuredProducts.map((p, idx) => (
            <motion.div 
              key={p.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.1 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="bg-accent text-bg py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-6xl md:text-[10vw] font-display italic leading-[0.85] mb-12 tracking-tighter">
              Timeless<br />90’s Energy
            </h2>
            <Link to="/shop">
              <button className="border border-bg px-12 py-4 uppercase text-xs tracking-widest font-bold hover:bg-bg hover:text-accent transition-all">
                Shop the Look
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Magazine-style Lookbook */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 relative group">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1200" 
                  alt="Lookbook 1" 
                  className="w-full aspect-[3/4] object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </motion.div>
              <div className="absolute top-12 -right-12 hidden lg:block">
                <h3 className="text-9xl font-display italic text-accent opacity-10 select-none">VOGUE</h3>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-[10px] uppercase font-bold tracking-[0.5em] mb-4 block">Editorial 01</span>
                <h2 className="text-5xl font-display italic mb-6">Silent<br />Structure</h2>
                <p className="text-text-secondary text-sm leading-loose mb-8">
                  Focusing on the architectural integrity of 90's streetwear. Minimal interventions, maximum impact. Each piece is a testament to the era's understated power.
                </p>
                <Link to="/shop" className="btn-editorial">View Story</Link>
              </motion.div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover grayscale" alt="lookbook detail" />
                <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover grayscale" alt="lookbook detail" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Section */}
      <section className="py-32 bg-accent/5 border-y border-accent/10" id="stores">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-[10px] uppercase font-bold tracking-[0.6em] mb-4 block">Our Physical Presence</span>
            <h2 className="text-6xl md:text-8xl font-display italic">The Archives</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {STORES.map((store) => (
              <motion.div 
                key={store.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden bg-bg border border-accent/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={store.image} 
                    className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105" 
                    alt={store.name}
                  />
                </div>
                <div className="p-10">
                  <h3 className="text-4xl font-display italic mb-4">{store.name}</h3>
                  <p className="flex items-start gap-3 text-text-secondary text-sm mb-8 font-medium">
                    <MapPin size={18} className="shrink-0 mt-0.5" /> 
                    {store.location}
                  </p>
                  <div className="flex items-center gap-4">
                    <a 
                      href={`https://wa.me/${store.whatsapp}`} 
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial flex items-center gap-2"
                    >
                      WhatsApp <MessageSquare size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Banner */}
      <section className="py-24 border-b border-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            {['Instagram', 'Twitter', 'Facebook'].map((social) => (
              <a 
                key={social}
                href="#"
                className="text-xs uppercase font-bold tracking-[0.5em] hover:opacity-50 transition-opacity flex items-center gap-2"
              >
                {social === 'Instagram' && <Instagram size={14} />}
                {social === 'Twitter' && <Twitter size={14} />}
                {social === 'Facebook' && <Facebook size={14} />}
                {social}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
