import { User, Package, Heart, MapPin, Settings, LogOut, Share2, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useWishlist } from '../hooks/useWishlist';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Profile() {
  const { wishlist } = useWishlist();
  const [activeView, setActiveView] = useState<'orders' | 'wishlist'>('orders');
  const [isCopying, setIsCopying] = useState(false);

  const dummyOrders = [
    { id: '#VQ90-0112', date: 'Oct 12, 2026', status: 'In Transit', total: 2499, tracking: 'ARCHIVE-EXP-889021', trackingUrl: '#' },
    { id: '#VQ90-0098', date: 'Sept 24, 2026', status: 'Delivered', total: 5499 },
  ];

  const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));

  const handleShareWishlist = () => {
    const ids = wishlist.join(',');
    const baseUrl = window.location.origin;
    const shareUrl = `${baseUrl}/shared-wishlist?ids=${ids}&user=John`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      setIsCopying(true);
      setTimeout(() => setIsCopying(false), 2000);
    });
  };

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <div className="flex flex-col md:flex-row gap-20 items-start">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-6">
          <div className="mb-12">
            <h1 className="text-5xl font-display italic tracking-tighter mb-4">Account</h1>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/5 border border-accent/10 flex items-center justify-center italic font-display text-2xl">J</div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest leading-none">John Doe</p>
                <p className="text-[8px] text-accent/50 uppercase tracking-[0.2em] mt-1">Archival Access: Tier I</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { id: 'orders', icon: Package, label: 'Archives Order' },
              { id: 'wishlist', icon: Heart, label: 'Curated Wishlist' },
              { id: 'addresses', icon: MapPin, label: 'Shipping Intel' },
              { id: 'settings', icon: Settings, label: 'Preferences' },
              { id: 'logout', icon: LogOut, label: 'Exit', color: 'text-red-500/50' },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  if (item.id === 'orders' || item.id === 'wishlist') {
                    setActiveView(item.id as 'orders' | 'wishlist');
                  }
                }}
                className={cn(
                  "flex items-center gap-4 py-3 text-[10px] uppercase font-bold tracking-[0.4em] transition-all border-b border-transparent",
                  activeView === item.id ? "border-accent text-accent" : "text-accent/40 hover:text-accent",
                  item.color || ""
                )}
              >
                <span className="shrink-0"><item.icon size={14} /></span>
                {item.label}
                {item.id === 'wishlist' && wishlist.length > 0 && (
                  <span className="ml-auto text-accent opacity-40">({wishlist.length})</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          {activeView === 'orders' ? (
            <section className="space-y-12">
              <div className="flex items-center justify-between border-b border-accent/5 pb-2">
                <h2 className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50">Order History</h2>
                <Package size={14} className="opacity-20" />
              </div>
              <div className="space-y-4">
                {dummyOrders.map((order) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group border border-accent/10 p-8 flex flex-wrap items-center justify-between gap-8 hover:bg-accent/5 transition-all"
                  >
                    <div className="flex gap-12">
                      <div>
                        <p className="text-accent/50 text-[8px] uppercase tracking-widest mb-2">ID</p>
                        <p className="font-bold text-sm tracking-widest">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-accent/50 text-[8px] uppercase tracking-widest mb-2">Established</p>
                        <p className="text-sm font-display italic">{order.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-12 items-center">
                      <div className="text-right">
                        <p className="text-accent/50 text-[8px] uppercase tracking-widest mb-2">Status</p>
                        <div className="flex flex-col items-end gap-1">
                          <span className={cn(
                            "text-[10px] font-bold uppercase tracking-widest",
                            order.status === 'In Transit' ? "text-accent" : "opacity-40"
                          )}>
                            {order.status}
                          </span>
                          {order.status === 'In Transit' && order.tracking && (
                            <div className="flex items-center gap-2 group/track">
                              <p className="text-[7px] uppercase tracking-widest opacity-30 font-mono">Ref: {order.tracking}</p>
                              <a href={order.trackingUrl} className="text-accent/40 group-hover/track:text-accent transition-colors">
                                <ExternalLink size={10} />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <p className="text-accent/50 text-[8px] uppercase tracking-widest mb-2">Total</p>
                        <p className="text-lg font-display italic font-bold">₹{order.total.toLocaleString()}</p>
                      </div>
                      <button className="btn-editorial py-2 px-6 text-[8px]">Details</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ) : (
            <section className="space-y-12">
              <div className="flex items-center justify-between border-b border-accent/5 pb-2">
                <div className="flex items-center gap-6">
                  <h2 className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50">Your Selections</h2>
                  {wishlist.length > 0 && (
                    <button 
                      onClick={handleShareWishlist}
                      className="flex items-center gap-2 text-[8px] uppercase font-bold tracking-widest text-accent/40 hover:text-accent transition-all pl-6 border-l border-accent/10"
                    >
                      {isCopying ? "Protocol Copied" : "Broadcast Link"}
                      <Share2 size={12} className={cn("transition-transform", isCopying && "scale-125")} />
                    </button>
                  )}
                </div>
                <Heart size={14} className="opacity-20" />
              </div>
              {wishlistItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {wishlistItems.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="py-24 text-center border border-dashed border-accent/20">
                  <p className="text-accent/30 font-display italic text-2xl">No items curated yet</p>
                </div>
              )}
            </section>
          )}

          <section className="mt-32 border border-accent p-12 relative overflow-hidden group">
            <div className="relative z-10 flex flex-col items-center text-center">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter italic uppercase">The Archives League</h2>
              <p className="mb-10 text-accent/60 max-w-md text-sm font-display italic">You are currently at Archival Access Tier I. Complete 3 more acquisitions to unlock editorial early access.</p>
              <button className="btn-editorial">Elevate Status</button>
            </div>
            <div className="absolute inset-0 bg-accent/5 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
          </section>
        </div>
      </div>
    </div>
  );
}
