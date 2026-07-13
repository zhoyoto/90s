import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, MessageCircle, Truck, ShieldCheck, RefreshCcw, Heart, Star, Send, Plus, Minus, AlertCircle, ShoppingBag } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../constants';
import { cn } from '../lib/utils';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeInfoTab, setActiveInfoTab] = useState('details');
  const [showValidation, setShowValidation] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();

  // Local reviews state for demo
  const [localReviews, setLocalReviews] = useState(REVIEWS.filter(r => r.id === 'r1' || r.id === 'r2'));
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [reviewError, setReviewError] = useState<string | null>(null);

  if (!product) return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">PIECE NOT FOUND</h1>
    </div>
  );

  const isWishlisted = isInWishlist(product.id);
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || (product.colors && !selectedColor)) {
      setShowValidation(true);
      setTimeout(() => setShowValidation(false), 3000);
      return;
    }

    addToCart({
      id: `${product.id}-${selectedSize}-${selectedColor || 'standard'}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor || 'Standard',
      quantity: quantity,
      image: product.images?.[0] || ''
    });
    
    navigate('/checkout');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError(null);

    if (newReview.rating === 0) {
      setReviewError('Please select a rating');
      return;
    }
    if (!newReview.comment.trim()) {
      setReviewError('Please enter a comment');
      return;
    }

    const review = {
      id: `r-${Date.now()}`,
      userName: 'Guest User',
      rating: newReview.rating,
      comment: newReview.comment,
      productImage: product.images?.[0] || ''
    };

    setLocalReviews([review, ...localReviews]);
    setNewReview({ rating: 0, comment: '' });
  };

  return (
    <div className="pt-32 pb-32 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <div className="mb-12 overflow-hidden">
        <Link to="/shop" className="group flex items-center gap-2 text-accent/60 hover:text-accent transition-colors text-[10px] uppercase font-bold tracking-[0.4em]">
          <ArrowLeft size={14} /> Back to Archives
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 mb-48">
        {/* Images Selection */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="aspect-[3/4] overflow-hidden bg-accent/5 relative border border-accent/5">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                src={product.images?.[activeImage] || ''}
                alt={product.name}
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
          
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    "aspect-[3/4] overflow-hidden border transition-all",
                    activeImage === idx ? "border-accent" : "border-accent/10 opacity-40 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Info */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-text-secondary text-[10px] uppercase font-bold tracking-[0.6em] mb-6 underline decoration-accent/20 underline-offset-8">{product.category}</p>
            <h1 className="text-6xl md:text-8xl font-display italic text-accent mb-8 leading-none tracking-tighter uppercase">{product.name}</h1>
            <p className="text-4xl font-display italic text-accent opacity-80 mb-16">₹{product.price.toLocaleString()}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-16"
          >
            {/* Size Selector */}
            <div>
              <div className="flex justify-between items-baseline mb-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent opacity-60 italic">Dimensions:</p>
                {selectedSize && (
                  <motion.span 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[10px] uppercase font-bold tracking-widest text-accent"
                  >
                    Size {selectedSize} Reserved
                  </motion.span>
                )}
              </div>
              <div className="flex flex-wrap gap-4">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 flex items-center justify-center border font-display italic font-bold text-lg transition-all relative overflow-hidden",
                      selectedSize === size 
                        ? "bg-accent text-bg border-accent shadow-2xl scale-110" 
                        : "border-accent/20 hover:border-accent text-accent/40"
                    )}
                  >
                    <span className="relative z-10">{size}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Swatches */}
            {product.colors && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] mb-6 text-accent opacity-60 italic">
                  Palette: <span className="text-accent ml-2 uppercase opacity-100 font-bold not-italic tracking-widest">{selectedColor || 'Pending Select'}</span>
                </p>
                <div className="flex flex-wrap gap-6">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        "group relative flex items-center justify-center w-12 h-12 transition-all duration-500",
                        selectedColor === color.name ? "p-1.5 border border-accent rounded-full scale-110" : "hover:scale-110"
                      )}
                      title={color.name}
                    >
                      <div 
                        className={cn(
                          "w-full h-full border border-accent/20 transition-all duration-500",
                          selectedColor === color.name ? "rounded-full" : "rounded-sm"
                        )}
                        style={{ backgroundColor: color.hex }}
                      />
                      {selectedColor === color.name && (
                        <motion.div 
                          layoutId="color-ring"
                          className="absolute -inset-1 border border-accent rounded-full"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <div className="space-y-4 my-20 relative">
            <AnimatePresence>
              {showValidation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -top-12 left-0 right-0 py-2 px-4 border border-accent/20 bg-bg backdrop-blur-sm flex items-center gap-3 text-accent text-[10px] uppercase font-bold tracking-widest"
                >
                  <AlertCircle size={14} />
                  Selection required for acquisition
                </motion.div>
              )}
            </AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full py-6 bg-accent text-bg font-display font-bold uppercase text-[10px] tracking-[0.6em] flex items-center justify-center gap-4 transition-all"
            >
              <ShoppingBag size={18} />
              Acquire Piece
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleWishlist(product.id)}
              className={cn(
                "w-full py-6 border transition-all font-display font-bold uppercase text-[10px] tracking-[0.6em] flex items-center justify-center gap-4",
                isWishlisted 
                  ? "bg-accent text-bg border-accent" 
                  : "border-accent/20 text-accent hover:bg-accent/5"
              )}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
              {isWishlisted ? 'Archived' : 'Archive'}
            </motion.button>
          </div>

          <div className="space-y-12 pt-12 border-t border-accent/10 mt-12 min-h-[400px]">
            <div className="flex gap-12 border-b border-accent/5 pb-4 overflow-x-auto scrollbar-hide">
              {['details', 'sizing', 'returns'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveInfoTab(tab)}
                  className={cn(
                    "text-[10px] uppercase font-bold tracking-[0.4em] transition-all relative pb-4 whitespace-nowrap",
                    activeInfoTab === tab ? "text-accent" : "text-accent/30 hover:text-accent/60"
                  )}
                >
                  {tab === 'sizing' ? 'Sizing Protocol' : tab === 'returns' ? 'Returns Policy' : 'Archive Details'}
                  {activeInfoTab === tab && (
                    <motion.div layoutId="activeInfoTabIndicator" className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeInfoTab === 'details' && (
                <motion.div 
                  key="details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <p className="text-accent/60 leading-loose text-sm font-display italic text-justify">{product.description}</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      '100% Premium Material Intelligence',
                      'Editorial Hand-Finished Seams',
                      'Archival 90s Silhouette',
                      'Limited Edition Release'
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-4 text-accent/60 text-[8px] uppercase font-bold tracking-[0.4em]">
                        <div className="w-1.5 h-1.5 bg-accent" /> {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeInfoTab === 'sizing' && (
                <motion.div 
                  key="sizing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="border border-accent/10">
                    <div className="grid grid-cols-3 bg-accent/5 p-4 border-b border-accent/10 text-[8px] uppercase font-bold tracking-widest text-accent/40">
                      <span>Label</span>
                      <span>Chest (cm)</span>
                      <span>Length (cm)</span>
                    </div>
                    {[
                      { l: 'M', c: '112-116', len: '72' },
                      { l: 'L', c: '116-120', len: '74' },
                      { l: 'XL', c: '122-126', len: '76' }
                    ].map(row => (
                      <div key={row.l} className="grid grid-cols-3 p-4 border-b border-accent/5 text-[10px] uppercase font-bold tracking-widest text-accent italic">
                        <span>{row.l}</span>
                        <span>{row.c}</span>
                        <span>{row.len}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[8px] opacity-40 uppercase tracking-widest italic">Archival fit is designed to be intentionally oversized.</p>
                </motion.div>
              )}

              {activeInfoTab === 'returns' && (
                <motion.div 
                  key="returns"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-10 border border-accent/10 bg-accent/5"
                >
                  <p className="text-[10px] uppercase font-bold tracking-[0.4em] mb-4 text-accent">Protocol 7-0-Archival:</p>
                  <p className="text-sm italic opacity-60 leading-relaxed">Pieces are eligible for exchange within 7 cycles of acquisition provided indices remain intact. Curated final drops are archival-only.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Related Selection */}
      {relatedProducts.length > 0 && (
        <section className="mb-48">
          <h2 className="text-3xl font-display font-bold italic tracking-tighter mb-16 text-accent uppercase">Complete The Aesthetic</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

