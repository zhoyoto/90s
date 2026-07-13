import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../hooks/useWishlist';
import ProductCard from '../components/ProductCard';

type PaymentMethod = 'upi' | 'whatsapp';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice } = useCart();
  const { wishlist } = useWishlist();
  const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('whatsapp');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    landmark: ''
  });

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center p-6 text-center bg-bg text-accent">
        <h1 className="text-6xl md:text-8xl font-display italic mb-10">Your Bag<br />is Empty</h1>
        <Link to="/shop" className="btn-editorial">
          Explore Collection
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const itemsList = cart.map(item => `- ${item.name} (${item.size}, ${item.color}) x${item.quantity}`).join('\n');
    const message = `Hi 90's Vogue, I'd like to place an order:
\nITEMS:
${itemsList}
\nTOTAL: ₹${totalPrice.toLocaleString()}
\nSHIPPING:
${formData.name}
${formData.phone}
${formData.address}, ${formData.city} - ${formData.pincode}
Landmark: ${formData.landmark || 'N/A'}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <div className="mb-12">
        <button 
          onClick={() => navigate(-1)} 
          className="group flex items-center gap-2 text-accent/60 hover:text-accent transition-colors text-[10px] uppercase font-bold tracking-[0.4em]"
        >
          <ArrowLeft size={14} /> Continue Shopping
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Form */}
        <div className="lg:col-span-7 space-y-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl md:text-[8vw] font-display italic tracking-tighter mb-4 uppercase">Checkout</h1>
            <p className="text-accent/50 text-[10px] uppercase font-bold tracking-[0.6em] underline decoration-accent/10 underline-offset-8">Establish Shipping Intelligence</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Recipient Name"
                  className="bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors text-sm w-full font-display italic text-accent"
                />
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="WhatsApp Number"
                  className="bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors text-sm w-full font-display italic text-accent"
                />
              </div>

              <textarea
                required
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={2}
                placeholder="Shipping Address"
                className="w-full bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors text-sm resize-none font-display italic text-accent"
              />

              <div className="grid grid-cols-2 gap-8">
                <input
                  required
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="City"
                  className="bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors text-sm w-full font-display italic text-accent"
                />
                <input
                  required
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder="Pincode"
                  className="bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors text-sm w-full font-display italic text-accent"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="btn-editorial w-full"
            >
              <MessageCircle size={18} className="mr-4" />
              Confirm via WhatsApp
            </motion.button>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5 h-fit">
          <div className="border border-accent/10 p-12">
            <h2 className="text-3xl font-display italic mb-12 border-b border-accent/5 pb-8 uppercase">Your Selection</h2>
            <div className="space-y-10 mb-12">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-8">
                  <div className="w-24 h-32 shrink-0 overflow-hidden bg-accent/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-opacity hover:opacity-80 transition-all duration-700" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">{item.name}</h4>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-accent/40 italic">{item.size} • {item.color}</p>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-[10px] font-bold opacity-30 italic">QTY: {item.quantity}</span>
                      <span className="text-xl font-display italic">₹{item.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-6 pt-10 border-t border-accent/10">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest opacity-40 italic">
                 <span>Logistics</span>
                 <span className="text-accent underline">Complementary</span>
              </div>
              <div className="flex justify-between items-baseline pt-6">
                 <span className="text-4xl font-display italic uppercase">Total</span>
                 <span className="text-4xl font-display italic">₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wishlist Section */}
      {wishlistItems.length > 0 && (
        <div className="mt-64 border-t border-accent/5 pt-24">
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/40 mb-6 block underline decoration-accent/10 underline-offset-8">Curatorial Backup</span>
          <h2 className="text-5xl md:text-7xl font-display italic mb-16 uppercase tracking-tighter">Saved for Later</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
             {wishlistItems.slice(0, 4).map(p => (
               <ProductCard key={p.id} product={p} />
             ))}
          </div>
        </div>
      )}
    </div>
  );
}
