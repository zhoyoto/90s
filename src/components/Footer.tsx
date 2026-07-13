import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-accent/10 pt-24 pb-32 md:pb-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-4xl font-display font-bold italic tracking-tighter mb-8 block text-accent">
            90’s Vogue
          </Link>
          <p className="text-text-secondary max-w-sm mb-12 leading-loose text-sm">
            A premium destination for modern luxury streetwear and men's fashion. Reimagining the 90's editorial aesthetic for the contemporary silhouette.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-accent hover:opacity-50 transition-opacity">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-accent hover:opacity-50 transition-opacity">
              <Twitter size={24} />
            </a>
            <a href="#" className="text-accent hover:opacity-50 transition-opacity">
              <Facebook size={24} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-[10px] uppercase tracking-[0.4em] mb-8 text-accent">Navigation</h4>
          <ul className="flex flex-col gap-5">
            {['Home', 'Collection', 'Stores', 'Profile', 'Admin'].map((item) => (
              <li key={item}>
                <Link 
                  to={item === 'Home' ? '/' : item === 'Collection' ? '/shop' : `/${item.toLowerCase()}`} 
                  className="text-accent hover:opacity-50 transition-opacity font-display italic text-lg"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-[10px] uppercase tracking-[0.4em] mb-8 text-accent">Newsletter</h4>
          <p className="text-text-secondary text-sm mb-6">Receive archival updates and early access to drops.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-accent/5 border border-accent/10 px-4 py-3 text-sm focus:outline-none focus:border-accent w-full"
            />
            <button className="bg-accent text-bg px-6 uppercase text-[10px] font-bold tracking-widest">Join</button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-accent/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-text-secondary text-[10px] uppercase tracking-[0.4em] font-bold">
          © {new Date().getFullYear()} 90’S VOGUE. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.4em] font-bold text-text-secondary">
          <a href="#" className="hover:text-accent transition-colors">Privacy</a>
          <a href="#" className="hover:text-accent transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
