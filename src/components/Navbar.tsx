import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Search, User, Heart } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Transparent to solid
      setIsScrolled(currentScrollY > 50);

      // Hide/Show on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 500) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ 
          y: isVisible ? 0 : -100,
          paddingTop: isScrolled ? '1rem' : '1.5rem',
          paddingBottom: isScrolled ? '1rem' : '1.5rem',
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 flex items-center justify-between',
          isScrolled ? 'bg-bg/95 backdrop-blur-2xl border-b border-accent/10 shadow-sm py-4' : 'bg-transparent py-8'
        )}
      >
        <div className="flex items-center gap-12">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -ml-2 text-accent"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="flex items-center gap-3 group">
            <span className="text-2xl md:text-3xl font-display italic font-bold tracking-tighter text-accent">
              90’s Vogue
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'Latest', path: '/shop?filter=new' },
              { name: 'Collection', path: '/shop' },
              { name: 'Lookbook', path: '/#featured' },
              { name: 'Stores', path: '/#stores' }
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="group relative text-[10px] uppercase tracking-[0.4em] font-bold text-accent/60 hover:text-accent transition-colors text-nowrap"
              >
                {link.name}
                <motion.span 
                  className="absolute -bottom-2 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-accent/5 rounded-full text-accent transition-colors hidden sm:block"
          >
            <Search size={18} />
          </motion.button>
          
          <Link to="/profile" className="hidden sm:block">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-accent/5 rounded-full text-accent transition-colors"
            >
              <Heart size={18} />
            </motion.button>
          </Link>

          <Link to="/profile" className="hidden sm:block">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-accent/5 rounded-full text-accent transition-colors"
            >
              <User size={18} />
            </motion.button>
          </Link>
          <Link to="/checkout" className="group relative">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-accent/5 rounded-full text-accent transition-colors relative"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-bg text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.div>
          </Link>
        </div>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg/95 backdrop-blur-2xl flex flex-col p-6 md:p-12"
          >
             <div className="flex justify-between items-center mb-24">
                <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-accent/40 italic">Search Archive</span>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-4 hover:bg-accent/5 rounded-full text-accent transition-all"
                >
                  <X size={32} />
                </button>
             </div>
             
             <div className="max-w-4xl w-full mx-auto">
                <form onSubmit={handleSearchSubmit} className="relative group">
                  <input 
                    autoFocus
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter keywords..."
                    className="w-full bg-transparent border-b border-accent/20 py-8 text-5xl md:text-8xl font-display italic outline-none focus:border-accent transition-colors placeholder:opacity-10 text-accent"
                  />
                  <div className="mt-8 flex flex-wrap gap-4">
                    {['Baggys', 'Summer', 'New Arrivals', 'Black'].map(suggestion => (
                      <button 
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setSearchQuery(suggestion);
                          navigate(`/search?q=${suggestion}`);
                          setIsSearchOpen(false);
                        }}
                        className="text-[10px] uppercase font-bold tracking-widest text-accent/40 hover:text-accent transition-colors border border-accent/10 hover:border-accent/40 px-4 py-1 italic"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </form>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-bg z-[70] p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-display font-bold text-xl">NAVIGATION</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Collection', path: '/shop' },
                  { name: 'Stores', path: '/#stores' },
                  { name: 'Profile', path: '/profile' }
                ].map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="text-4xl font-display font-semibold italic uppercase tracking-tighter text-accent hover:pl-4 transition-all"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-accent/10">
                <p className="text-text-secondary text-[10px] uppercase tracking-[0.4em] font-bold mb-6">Connect</p>
                <div className="flex flex-col gap-4">
                  <a href="#" className="text-lg font-display italic">Instagram</a>
                  <a href="#" className="text-lg font-display italic">WhatsApp</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
