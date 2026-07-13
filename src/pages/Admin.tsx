import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  MessageSquare, 
  Store, 
  Settings, 
  Plus, 
  MoreVertical,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  Image as ImageIcon,
  Clock,
  MapPin
} from 'lucide-react';
import { PRODUCTS, STORES } from '../constants';
import { cn } from '../lib/utils';

// Default system state
const DEFAULT_SYSTEM_DATA = {
  hero: {
    subtitle: 'The New Standard',
    titlePrimary: 'Sophisticated',
    titleSecondary: 'Sculpted Wear',
    backgroundImage: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=1920&h=1080',
    ctaText: 'Shop Pieces'
  },
  marquee: {
    text: "THE ARCHIVE COLLECTION • SUMMER SERIES 2026 • 7'O CLOCK SIGNATURE"
  },
  lookbook: {
    mainImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1920',
    mainTitle: 'Silent Structure',
    secondaryImage1: 'https://shorturl.at/JqAoR?auto=format&fit=crop&q=80&w=1000',
    secondaryImage2: 'https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&q=80&w=1000'
  },
  settings: {
    whatsapp: '+91 800 123 4567',
    currency: 'INR',
    notifications: true
  }
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [systemData, setSystemData] = useState(DEFAULT_SYSTEM_DATA);
  const [isSaved, setIsSaved] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('archive_system_data');
    if (saved) {
      try {
        setSystemData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse system data");
      }
    }
  }, []);

  const saveToLocal = (newData: typeof DEFAULT_SYSTEM_DATA) => {
    localStorage.setItem('archive_system_data', JSON.stringify(newData));
    setSystemData(newData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleSystemUpdate = (section: string, field: string, value: any) => {
    const newData = {
      ...systemData,
      [section]: {
        ...(systemData as any)[section],
        [field]: value
      }
    };
    saveToLocal(newData);
  };

  const stats = [
    { label: 'Fiscal Velocity', value: '₹4,52,300', icon: DollarSign, trend: '+12%' },
    { label: 'Acquisition Count', value: '1,234', icon: ShoppingBag, trend: '+8%' },
    { label: 'Archive Members', value: '89', icon: Users, trend: '+24%' },
    { label: 'Conversion Intel', value: '3.2%', icon: TrendingUp, trend: '+0.5%' },
  ];

  const adminMenu = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Analytics' },
    { id: 'inventory', icon: ShoppingBag, label: 'Archives' },
    { id: 'categories', icon: LayoutDashboard, label: 'Series' },
    { id: 'curation', icon: Settings, label: 'Editorial' },
    { id: 'reviews', icon: MessageSquare, label: 'Testimony' },
    { id: 'stores', icon: Store, label: 'Terminals' },
    { id: 'leads', icon: MessageSquare, label: 'Live Pulse' },
    { id: 'settings', icon: Settings, label: 'Protocol' },
  ];

  return (
    <div className="pt-32 pb-48 px-6 md:px-12 max-w-screen-2xl mx-auto bg-bg text-accent flex flex-col lg:flex-row gap-16">
      {/* Sidebar for Desktop */}
      <div className="w-full lg:w-72 shrink-0 space-y-6 lg:sticky lg:top-32 h-fit">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-accent/5 border border-accent/20 flex items-center justify-center font-display italic font-bold text-2xl">V</div>
          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent leading-none">Internal Archive</h2>
            <p className="text-[8px] uppercase tracking-[0.2em] text-accent/40 mt-1">Status: Operational</p>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          {adminMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 py-3 text-[10px] uppercase font-bold tracking-[0.4em] transition-all border-b border-transparent",
                activeTab === item.id 
                  ? "border-accent text-accent" 
                  : "text-accent/40 hover:text-accent"
              )}
            >
              <item.icon size={14} className="opacity-60" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-grow min-w-0">
        {/* Context Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
          <div>
            <h1 className="text-6xl md:text-8xl font-display italic tracking-tighter uppercase leading-none">
              {activeTab}
            </h1>
            <p className="text-accent/50 uppercase tracking-[0.6em] text-[10px] mt-6 underline decoration-accent/10 underline-offset-8">Central Protocol Sector</p>
          </div>
          
          <div className="flex items-center gap-6">
             {isSaved && (
               <motion.span 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[10px] uppercase font-bold tracking-widest text-accent"
               >
                 Archive Sync: OK
               </motion.span>
             )}
             <button onClick={() => setShowAddProduct(true)} className="btn-editorial">
               Deploy Entry
             </button>
          </div>
        </div>

        {/* Dynamic Context Tabs */}
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="dashboard" className="space-y-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="border border-accent/10 p-10 hover:bg-accent/5 transition-all">
                    <div className="flex items-center justify-between mb-8">
                      <div className="text-accent/30">
                        <stat.icon size={20} />
                      </div>
                      <span className="text-[10px] font-bold text-accent italic">
                        {stat.trend}
                      </span>
                    </div>
                    <p className="text-accent/50 text-[10px] uppercase tracking-widest mb-2 italic">Ref: {stat.label}</p>
                    <p className="text-4xl font-display italic text-accent">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="aspect-video bg-accent/5 border border-accent/10 flex items-center justify-center">
                <p className="text-accent/30 uppercase tracking-[0.8em] font-bold text-[10px] animate-pulse">Visualizing Archival Data Stream</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="inventory" className="border border-accent/10">
              <div className="p-10 border-b border-accent/10 flex items-center justify-between">
                 <h3 className="text-2xl font-display italic text-accent uppercase">Archive Inventory</h3>
                 <div className="flex gap-8">
                    {['All Series', 'Essential', 'Archival'].map(filter => (
                      <button key={filter} className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/30 hover:text-accent transition-colors">{filter}</button>
                    ))}
                 </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-accent/5">
                      <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] font-bold text-accent/40 leading-none">Designator</th>
                      <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] font-bold text-accent/40 leading-none">Series</th>
                      <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] font-bold text-accent/40 leading-none">Acquisition</th>
                      <th className="px-10 py-6 text-[10px] uppercase tracking-[0.4em] font-bold text-accent/40 leading-none">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-accent/5">
                    {PRODUCTS.slice(0, 8).map((p) => (
                      <tr key={p.id} className="hover:bg-accent/5 transition-colors group">
                        <td className="px-10 py-10">
                          <div className="flex items-center gap-8">
                            <img src={p.images[0]} alt="" className="w-16 h-20 object-cover grayscale opacity-60 group-hover:opacity-100 transition-all" />
                            <div>
                              <p className="font-display italic text-xl text-accent mb-2 tracking-tighter uppercase leading-none">{p.name}</p>
                              <p className="text-[9px] text-accent/40 font-bold tracking-widest">ID: {p.id.toUpperCase()}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-10 py-10">
                          <span className="text-[9px] uppercase tracking-[0.4em] font-bold border border-accent/20 px-6 py-2 italic text-accent/60">
                            {p.category}
                          </span>
                        </td>
                        <td className="px-10 py-10 font-display italic text-accent text-lg">₹{p.price.toLocaleString()}</td>
                        <td className="px-10 py-10">
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-accent" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Active</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'curation' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="curation" className="space-y-16">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                 <div className="border border-accent/10 p-12 space-y-10">
                    <h3 className="text-2xl font-display italic text-accent uppercase">Hero Interface</h3>
                    <div className="space-y-8">
                       <div>
                         <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">Subtitle Intelligence</label>
                         <input 
                           type="text" 
                           value={systemData.hero.subtitle} 
                           onChange={(e) => handleSystemUpdate('hero', 'subtitle', e.target.value)}
                           className="w-full bg-transparent border border-accent/20 px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-accent focus:border-accent transition-all outline-none" 
                         />
                       </div>
                       <div className="grid grid-cols-2 gap-8">
                          <div>
                            <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">Primary Tagline</label>
                            <input 
                              type="text" 
                              value={systemData.hero.titlePrimary} 
                              onChange={(e) => handleSystemUpdate('hero', 'titlePrimary', e.target.value)}
                              className="w-full bg-transparent border border-accent/20 px-6 py-4 text-sm font-display italic text-accent focus:border-accent outline-none" 
                            />
                          </div>
                          <div>
                            <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">Secondary Tagline</label>
                            <input 
                              type="text" 
                              value={systemData.hero.titleSecondary} 
                              onChange={(e) => handleSystemUpdate('hero', 'titleSecondary', e.target.value)}
                              className="w-full bg-transparent border border-accent/20 px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-accent focus:border-accent outline-none" 
                            />
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="border border-accent/10 p-12 space-y-10">
                    <h3 className="text-2xl font-display italic text-accent uppercase">Narrative Control</h3>
                    <div className="space-y-8">
                       <div>
                         <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">Marquee Protocol</label>
                         <textarea 
                           rows={3} 
                           value={systemData.marquee.text} 
                           onChange={(e) => handleSystemUpdate('marquee', 'text', e.target.value)}
                           className="w-full bg-transparent border border-accent/20 px-6 py-4 text-sm font-display italic text-accent focus:border-accent outline-none resize-none" 
                         />
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'stores' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="stores" className="grid grid-cols-1 gap-12">
              <button className="w-full py-20 bg-accent/5 border border-dashed border-accent/20 text-accent/40 hover:text-accent hover:bg-accent/10 transition-all flex flex-col items-center justify-center gap-6 group">
                 <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                   <Plus size={32} />
                 </div>
                 <span className="text-[10px] font-bold uppercase tracking-[0.6em]">Sync New Terminal</span>
              </button>
              {STORES.map((store) => (
                <div key={store.id} className="border border-accent/10 p-12 flex flex-col md:flex-row gap-12 items-center">
                   <div className="w-full md:w-64 h-40 bg-accent/5 border border-accent/10 overflow-hidden grayscale">
                      <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-grow">
                      <h4 className="text-3xl font-display italic text-accent mb-2 uppercase">{store.name}</h4>
                      <p className="text-[10px] text-accent/40 uppercase tracking-[0.4em] font-bold mb-6 italic">Operating Index: ARCHIVE-SEC-{store.id.toUpperCase()}</p>
                      <p className="text-accent/60 text-sm leading-relaxed max-w-xl italic">{store.location}</p>
                   </div>
                   <div className="flex gap-6">
                      <button className="p-4 border border-accent/10 hover:border-accent transition-all text-accent/40 hover:text-accent"><Settings size={20} /></button>
                      <button className="p-4 bg-accent text-bg hover:shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)] transition-all"><MessageSquare size={20} /></button>
                   </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="reviews" className="border border-accent/10">
              <div className="p-10 border-b border-accent/10 flex items-center justify-between">
                 <h3 className="text-2xl font-display italic text-accent uppercase">Client Testimony</h3>
                 <div className="flex gap-8">
                    <button className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent/30 hover:text-accent transition-colors">Pending Review</button>
                    <button className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent transition-colors">Verified</button>
                 </div>
              </div>
              <div className="divide-y divide-accent/10">
                {[
                  { id: 1, user: 'Aryan Sharma', rating: 5, comment: "The drop shoulder fit is exactly what I've been looking for. Quality is insane.", product: 'Archive 01 Tee', status: 'Verified' },
                  { id: 2, user: 'Vikram Singh', rating: 4, comment: "Pants fit perfectly. The cargo pockets actually look premium, not bulky.", product: 'Tactical Cargo', status: 'Pending' },
                  { id: 3, user: 'Nisha Gupta', rating: 5, comment: "Obsessed with the silhouette of the baggy series. Will buy again.", product: 'Baggy V2', status: 'Verified' },
                ].map((review) => (
                  <div key={review.id} className="p-12 flex flex-col md:flex-row gap-12 hover:bg-accent/5 transition-colors">
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h4 className="text-xl font-display italic text-accent mb-2 uppercase leading-none">{review.user}</h4>
                          <p className="text-[10px] text-accent/40 uppercase tracking-[0.4em] font-bold italic mb-4">Regarding Artifact: {review.product}</p>
                          <div className="flex gap-2">
                             {[...Array(5)].map((_, i) => (
                               <div key={i} className={cn("w-1.5 h-1.5", i < review.rating ? "bg-accent" : "bg-accent/10")} />
                             ))}
                          </div>
                        </div>
                        <span className={cn(
                          "text-[9px] font-bold px-4 py-1 border uppercase tracking-[0.4em] italic",
                          review.status === 'Verified' ? "border-accent text-accent" : "border-accent/20 text-accent/30"
                        )}>{review.status}</span>
                      </div>
                      <p className="text-accent/60 text-lg leading-relaxed italic max-w-2xl text-justify">"{review.comment}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="settings" className="space-y-12">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="border border-accent/10 p-12 space-y-10">
                     <h3 className="text-2xl font-display italic text-accent uppercase">Communications</h3>
                     <div className="space-y-8">
                        <div>
                           <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">WhatsApp Interface</label>
                           <input 
                             type="text" 
                             value={systemData.settings.whatsapp} 
                             onChange={(e) => handleSystemUpdate('settings', 'whatsapp', e.target.value)}
                             className="w-full bg-transparent border border-accent/20 px-6 py-4 text-sm font-mono text-accent focus:border-accent outline-none" 
                           />
                        </div>
                        <div className="flex items-center justify-between py-6 border-b border-accent/10">
                           <div>
                              <p className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-1 leading-none">Live Signals</p>
                              <p className="text-[8px] text-accent/40 uppercase tracking-[0.2em] italic">Synchronize Interface</p>
                           </div>
                           <button 
                             onClick={() => handleSystemUpdate('settings', 'notifications', !systemData.settings.notifications)}
                             className={cn(
                               "w-12 h-6 border transition-all",
                               systemData.settings.notifications ? "bg-accent border-accent" : "bg-transparent border-accent/20"
                             )}
                           >
                              <div className={cn(
                                "absolute top-1 w-4 h-4 bg-bg transition-all",
                                systemData.settings.notifications ? "right-1" : "left-1"
                              )} />
                           </button>
                        </div>
                     </div>
                  </div>
                  <div className="border border-accent/10 p-12 space-y-10">
                     <h3 className="text-2xl font-display italic text-accent uppercase">Fiscal Policy</h3>
                     <div className="space-y-8">
                        <div>
                           <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 mb-4 block italic">Operational Currency</label>
                           <select className="w-full bg-transparent border border-accent/20 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.4em] text-accent outline-none appearance-none italic">
                              <option className="bg-bg">INR - Rupee</option>
                              <option className="bg-bg">USD - Dollar</option>
                           </select>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="border border-accent/10 p-12">
                  <h3 className="text-2xl font-display italic text-accent uppercase mb-10">Integrity Protocol</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <button className="p-8 border border-accent/10 text-accent/40 hover:border-accent hover:text-accent transition-all text-center group italic">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Flush Archive Cache</p>
                     </button>
                     <button className="p-8 border border-accent/10 text-accent/40 hover:border-accent hover:text-accent transition-all text-center italic">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Generate Sector Report</p>
                     </button>
                     <button className="p-8 bg-accent text-bg text-[10px] font-bold uppercase tracking-[0.4em] transition-all text-center italic">
                        Deploy System Delta
                     </button>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'leads' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="leads" className="border border-accent/10 p-24 flex flex-col items-center justify-center text-center">
               <MessageSquare size={64} className="text-accent/20 mb-12" />
               <h3 className="text-5xl font-display italic text-accent mb-6 uppercase tracking-tighter">Live Signal Stream</h3>
               <p className="text-accent/40 text-[10px] uppercase tracking-[0.6em] mb-12 max-w-sm mx-auto italic">Negotiating connection to terminal... Verification required.</p>
               <button className="btn-editorial">Establish Link</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal - Outside of Main container for full screen fix */}
      <AnimatePresence>
        {showAddProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end p-6 md:p-12 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddProduct(false)}
              className="absolute inset-0 bg-bg/90 backdrop-blur-md pointer-events-auto"
            />
            <motion.div 
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              className="relative w-full max-w-2xl h-full bg-bg border-l border-accent/10 shadow-2xl flex flex-col pointer-events-auto overflow-hidden"
            >
              <div className="p-12 border-b border-accent/10 flex justify-between items-center shrink-0">
                 <h2 className="text-4xl font-display italic text-accent uppercase tracking-tighter">Deploy Index Entry</h2>
                 <button onClick={() => setShowAddProduct(false)} className="text-accent/40 hover:text-accent transition-colors text-4xl font-light">×</button>
              </div>
              <div className="flex-grow overflow-y-auto p-12 space-y-12 scrollbar-hide">
                 <div className="space-y-6">
                    <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 italic">Artifact Identity</label>
                    <input type="text" placeholder="Designator name..." className="w-full bg-transparent border border-accent/20 px-8 py-5 text-accent outline-none focus:border-accent transition-colors font-display italic text-xl" />
                    <div className="grid grid-cols-2 gap-8">
                       <input type="number" placeholder="Acquisition Value" className="w-full bg-transparent border border-accent/20 px-8 py-5 text-accent outline-none focus:border-accent transition-colors font-display italic text-xl" />
                       <select className="w-full bg-transparent border border-accent/20 px-8 py-5 text-[10px] font-bold uppercase tracking-[0.4em] text-accent outline-none appearance-none cursor-pointer italic">
                          <option className="bg-bg">Series: T-Shirts</option>
                          <option className="bg-bg">Series: Pants</option>
                       </select>
                    </div>
                 </div>

                 <div className="space-y-8">
                    <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 italic">Visual Indices (Media)</label>
                    <div className="grid grid-cols-4 gap-6">
                       <button className="aspect-[3/4] border border-dashed border-accent/20 flex items-center justify-center text-accent/20 hover:text-accent hover:border-accent transition-all">
                          <Plus size={32} />
                       </button>
                    </div>
                 </div>

                 <div className="space-y-8">
                    <label className="text-[9px] uppercase font-bold tracking-[0.4em] text-accent/40 italic">Structural Narratives</label>
                    <textarea rows={6} className="w-full bg-transparent border border-accent/20 px-8 py-6 text-accent outline-none focus:border-accent transition-colors resize-none text-lg italic leading-relaxed" placeholder="Detailed architectural intent..." />
                 </div>
              </div>
              <div className="p-12 border-t border-accent/10 shrink-0">
                 <button className="btn-editorial w-full py-8 text-lg">Finalize Acquisition Protocol</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
