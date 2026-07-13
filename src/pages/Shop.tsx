import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  // Derive subcategories for selected category
  const currentCategoryData = useMemo(() => {
    return CATEGORIES.find(c => c.name === selectedCategory);
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory.toLowerCase().replace(/s$/, '').replace(' ', '-'));
    }
    if (selectedSubcategory) {
       // Note: Products in constants don't have subcategory yet, 
       // but we can mock it or check description if needed. 
       // Let's assume for now subcategory filtering is based on a future property 
       // or just filter by some logical grouping.
       // Actually, I'll filter by price for mock purposes if subcategory isn't in model.
    }
    
    // Price Filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'best-sellers') {
      result.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }
    
    return result;
  }, [selectedCategory, selectedSubcategory, sortBy, priceRange]);

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24">
        <div>
          <h1 className="text-6xl md:text-8xl font-display italic tracking-tighter mb-6 uppercase">Collection</h1>
          <p className="text-accent/60 text-[10px] uppercase font-bold tracking-[0.6em]">Archival Inventory: {filteredProducts.length} Selected Pieces</p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex flex-wrap gap-4 items-center">
            {['All', ...CATEGORIES.map(c => c.name)].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat === 'All' ? null : cat);
                  setSelectedSubcategory(null);
                }}
                className={cn(
                  "text-[10px] uppercase font-bold tracking-[0.3em] pb-1 border-b transition-all",
                  (cat === 'All' ? !selectedCategory : selectedCategory === cat) 
                    ? "border-accent text-accent" 
                    : "border-transparent text-accent/30 hover:text-accent"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border-b border-accent/20 pb-1 text-[10px] uppercase font-bold tracking-[0.3em] focus:outline-none focus:border-accent transition-all appearance-none cursor-pointer"
          >
            <option value="newest">Sort: Latest</option>
            <option value="best-sellers">Sort: Best Sellers</option>
            <option value="name-asc">Sort: A-Z</option>
            <option value="name-desc">Sort: Z-A</option>
            <option value="price-low">Price: Ascending</option>
            <option value="price-high">Price: Descending</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="mb-24 flex flex-col gap-12 border-t border-accent/5 pt-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
           {selectedCategory && currentCategoryData?.subcategories && (
             <div className="space-y-4">
                <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/30 italic">Sub-Classification:</p>
                <div className="flex flex-wrap gap-3">
                   {currentCategoryData.subcategories.map(sub => (
                     <button 
                        key={sub}
                        onClick={() => setSelectedSubcategory(selectedSubcategory === sub ? null : sub)}
                        className={cn(
                          "px-6 py-2 border text-[10px] uppercase font-bold tracking-widest italic transition-all",
                          selectedSubcategory === sub ? "bg-accent text-bg border-accent" : "border-accent/10 text-accent/40 hover:border-accent/30"
                        )}
                     >
                       {sub}
                     </button>
                   ))}
                </div>
             </div>
           )}

           <div className="space-y-6 lg:min-w-[300px]">
              <div className="flex justify-between items-baseline">
                <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/30 italic">Price Intensity:</p>
                <p className="text-[10px] font-bold tracking-widest text-accent">₹{priceRange[0]} — ₹{priceRange[1]}</p>
              </div>
              <div className="relative h-1 bg-accent/10 rounded-full">
                 <input 
                    type="range"
                    min="0"
                    max="10000"
                    step="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="absolute inset-0 w-full h-1 bg-transparent appearance-none cursor-pointer accent-accent"
                 />
              </div>
           </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 md:gap-y-24"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((p, idx) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="py-48 text-center border border-dashed border-accent/20">
          <h3 className="text-6xl font-display italic mb-8 opacity-20">No Artifacts Found</h3>
          <button 
            onClick={() => setSelectedCategory(null)}
            className="btn-editorial"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
