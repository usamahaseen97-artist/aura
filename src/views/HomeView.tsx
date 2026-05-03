import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { Product } from '../types';
import { motion } from 'motion/react';

interface HomeViewProps {
  onProductClick: (product: Product) => void;
  onCategoryClick: (category: string) => void;
}

export const HomeView = ({ onProductClick, onCategoryClick }: HomeViewProps) => {
  const featured = products.filter(p => p.featured);

  return (
    <div className="space-y-20 pb-20">
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522335715783-0d70f5de21b3?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-rose/10 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-white/30 backdrop-blur-md text-brand-text text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border border-white/40">
              Nouveau Collection
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-brand-text leading-[0.9] mb-8">
              Beauty in its <br />
              <span className="italic">truest</span> form.
            </h1>
            <p className="text-lg text-brand-text/80 mb-10 leading-relaxed font-light">
              Discover our curated collection of botanical skincare and high-performance makeup designed for every skin tone.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => onCategoryClick('All')}
                className="bg-brand-text text-white px-8 py-4 rounded-full font-medium tracking-widest hover:bg-brand-rose transition-all duration-300 transform hover:-translate-y-1 shadow-xl"
              >
                SHOP ALL
              </button>
              <button className="border border-brand-text/20 backdrop-blur-md px-8 py-4 rounded-full font-medium tracking-widest hover:bg-white/50 transition-all duration-300">
                OUR STORY
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-[1px] h-12 bg-brand-text" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {['Makeup', 'Skincare', 'Haircare', 'Fragrances'].map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryClick(cat)}
              className="relative aspect-square overflow-hidden rounded-2xl group"
            >
              <img 
                src={
                  cat === 'Makeup' ? 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600' :
                  cat === 'Skincare' ? 'https://images.unsplash.com/photo-1556228578-0d85b1a4d52d?auto=format&fit=crop&w=600' :
                  cat === 'Haircare' ? 'https://images.unsplash.com/photo-1527799822367-3188572f4851?auto=format&fit=crop&w=600' :
                  'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600'
                }
                alt={cat}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white font-serif text-2xl tracking-wide">{cat}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="text-center mb-16">
          <span className="text-brand-rose text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">Curated for you</span>
          <h2 className="text-4xl md:text-5xl">House Favorites</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </section>

      <section className="bg-brand-pink/30 py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl leading-tight">Crafted for the conscious soul.</h2>
            <p className="text-lg text-brand-text/70 leading-relaxed font-light">
              We believe in beauty that radiates from within. Our formulas are strictly vegan, cruelty-free, and ethically sourced from the finest botanicals.
            </p>
            <ul className="space-y-4">
              {['100% Vegan & Cruelty Free', 'Dermatologically Tested', 'Sustainable Packaging'].map((item) => (
                <li key={item} className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-brand-rose rounded-full" />
                  <span className="text-sm font-medium tracking-wide">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop" 
              alt="Ethical beauty"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-rose/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>
    </div>
  );
};
