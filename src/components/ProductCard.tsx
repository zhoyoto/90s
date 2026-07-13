import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { cn } from '../lib/utils';
import { useWishlist } from '../hooks/useWishlist';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-bg border border-accent/5 group-hover:border-accent/10 transition-all duration-700">
        <Link to={`/product/${product.id}`} className="block h-full cursor-none">
          {/* Main Image */}
          <motion.div className="h-full w-full overflow-hidden">
            <motion.img
              initial={{ scale: 1.1 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              src={product.images?.[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'}
              alt={product.name}
              className="h-full w-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          {/* Hover Image */}
          {product.images?.[1] && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none">
              <motion.img
                whileHover={{ scale: 1.15 }}
                src={product.images[1]}
                alt={product.name}
                className="h-full w-full object-cover filter grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Minimal Cursor Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 bg-accent/20 backdrop-blur-md text-bg border border-bg/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
            >
              <div className="flex flex-col items-center">
                <Eye size={20} className="mb-1" />
                <span className="text-[8px] font-bold uppercase tracking-[0.4em]">View</span>
              </div>
            </motion.div>
          </div>
          
          {/* Premium Bottom Fade */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </Link>


        {/* Labels */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.newArrival && (
            <span className="bg-accent text-bg text-[8px] uppercase font-bold tracking-[0.2em] px-3 py-1.5">
              New Arrival
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-bg text-accent border border-accent/20 text-[8px] uppercase font-bold tracking-[0.2em] px-3 py-1.5">
              Essential
            </span>
          )}
        </div>

        {/* Wishlist Toggle Overlay Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 p-2 bg-bg/80 text-accent hover:bg-accent hover:text-bg transition-all z-10 border border-accent/10 active:scale-90"
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex justify-between items-baseline">
          <p className="text-[10px] text-text-secondary uppercase tracking-[0.3em] font-medium leading-none">
            {product.category}
          </p>
          <p className="text-sm font-display italic leading-none opacity-80 font-bold">₹{product.price.toLocaleString()}</p>
        </div>
        <Link 
          to={`/product/${product.id}`}
          className="block text-xl md:text-2xl font-display italic text-accent tracking-tighter hover:opacity-70 transition-opacity leading-tight"
        >
          {product.name}
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
