import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-text text-white/90 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-20">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-bold tracking-tight text-white">LUMIÈRE</h2>
          <p className="text-sm font-light leading-relaxed max-w-xs">
            Botanical formulas for the conscious soul. Cultivating beauty through nature and science since 2024.
          </p>
          <div className="flex space-x-4">
            <Instagram size={20} className="hover:text-brand-rose cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-brand-rose cursor-pointer transition-colors" />
            <Facebook size={20} className="hover:text-brand-rose cursor-pointer transition-colors" />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-rose">Shop</h3>
          <ul className="space-y-4 text-sm font-light">
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Skincare</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Makeup</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Haircare</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Fragrances</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-rose">Company</h3>
          <ul className="space-y-4 text-sm font-light">
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Our Story</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Journal</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Careers</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Accessibility</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-rose">Join the Lumière Circle</h3>
          <p className="text-sm font-light">Sign up to receive early access to new launches and seasonal rituals.</p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-transparent border-b border-white/20 py-2 focus:border-brand-rose outline-none transition-colors"
            />
            <button className="absolute right-0 bottom-2">
              <ArrowUpRight size={20} className="text-brand-rose" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold opacity-40">
        <p>© 2024 LUMIÈRE COSMETIQUES. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Shipping & Returns</span>
        </div>
      </div>
    </footer>
  );
};
