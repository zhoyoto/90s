import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

export default function SharedWishlist() {
  const [searchParams] = useSearchParams();
  const ids = searchParams.get('ids')?.split(',') || [];
  
  const curatorsName = searchParams.get('user') || 'A Friend';
  const sharedItems = PRODUCTS.filter(p => ids.includes(p.id));

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent min-h-screen">
      <div className="mb-24">
        <Link 
          to="/shop"
          className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.4em] text-accent/50 hover:text-accent transition-colors mb-12"
        >
          <ArrowLeft size={14} />
          Back to Archives
        </Link>
        <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50 mb-6 block underline decoration-accent/20 underline-offset-8">Curatorial Broadcast</span>
        <h1 className="text-6xl md:text-[8vw] font-display italic tracking-tighter mb-8 uppercase leading-none">{curatorsName}'s<br />Selection</h1>
        <p className="text-sm italic opacity-60 max-w-md">Collection curated and shared with archival precision.</p>
      </div>

      {sharedItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 md:gap-y-24">
          {sharedItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="py-48 text-center border border-dashed border-accent/20">
          <ShoppingBag size={64} className="mx-auto mb-12 opacity-10" />
          <h3 className="text-4xl font-display italic opacity-20 text-accent/50">Transmission Empty</h3>
          <p className="text-sm italic opacity-40 max-w-sm mx-auto mt-4 px-6">The shared archive seems to have been decommissioned or is currently vacant.</p>
        </div>
      )}
    </div>
  );
}
