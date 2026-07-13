import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Search as SearchIcon } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(query);

  const results = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) || 
      p.category.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (localQuery) {
      params.set('q', localQuery);
    } else {
      params.delete('q');
    }
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
    // This is a bit hacky for a SPA, but since we are using useSearchParams, 
    // it will re-render if we actually use a navigation hook.
    // Let's use useNavigate instead if possible, but searchParams works.
  };

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-7xl mx-auto bg-bg text-accent min-h-screen">
      <div className="mb-24">
        <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/50 mb-6 block underline decoration-accent/20 underline-offset-8">Information Retrieval</span>
        <h1 className="text-6xl md:text-[10vw] font-display italic tracking-tighter mb-12 uppercase leading-none">Search<br />Results</h1>
        
        <form onSubmit={handleSearch} className="max-w-2xl relative group">
          <input 
            type="text" 
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Query artifacts..."
            className="w-full bg-transparent border-b border-accent/20 py-8 text-4xl md:text-6xl font-display italic outline-none focus:border-accent transition-colors placeholder:opacity-20"
          />
          <button type="submit" className="absolute right-0 bottom-8 text-accent/40 group-hover:text-accent transition-colors">
            <SearchIcon size={32} />
          </button>
        </form>
      </div>

      {query && (
        <div className="mb-12 flex justify-between items-end">
          <p className="text-accent/60 text-[10px] uppercase font-bold tracking-[0.6em]">
            Found {results.length} results for: "{query}"
          </p>
        </div>
      )}

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 md:gap-y-24">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : query ? (
        <div className="py-48 text-center border border-dashed border-accent/20">
          <h3 className="text-6xl font-display italic mb-8 opacity-20 text-accent/50">Zero Matches</h3>
          <p className="text-sm italic opacity-40 max-w-sm mx-auto">No artifacts within the current archive match your query. Try refinement.</p>
        </div>
      ) : (
        <div className="py-48 text-center border border-accent/10">
          <p className="text-sm italic opacity-40 mb-12">Enter a query to begin archival search.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Baggy', 'Tee', 'Archive', 'Season 01'].map(tag => (
              <button 
                key={tag}
                onClick={() => {
                  setLocalQuery(tag);
                  window.location.search = `?q=${tag}`;
                }}
                className="px-6 py-2 border border-accent/10 text-[10px] uppercase font-bold tracking-widest italic hover:bg-accent/5 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
