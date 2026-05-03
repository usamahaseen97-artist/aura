import { useState } from 'react';
import { ArrowLeft, Plus, Minus, Star, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailView = ({ product, onBack, onAddToCart }: ProductDetailViewProps) => {
  const [localQuantity, setLocalQuantity] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-4 py-32">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-sm font-medium mb-12 hover:text-brand-rose transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Back to Collection</span>
      </button>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-[3/4] overflow-hidden rounded-3xl bg-brand-pink/20 sticky top-32"
        >
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <span className="text-brand-rose text-xs font-bold uppercase tracking-[0.3em]">{product.category}</span>
            <h1 className="text-5xl">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <p className="text-3xl font-light tracking-tight">${product.price}</p>
              <div className="flex items-center space-x-1 text-brand-rose">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                <span className="text-xs text-gray-400 ml-2">(240 reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed font-light text-lg">
            {product.description}
          </p>

          <div className="space-y-6 pt-6 border-t border-brand-rose/20">
            <div className="flex items-center space-x-6">
              <div className="flex items-center border border-brand-rose/30 rounded-full px-4 py-2">
                <button 
                  onClick={() => setLocalQuantity(Math.max(1, localQuantity - 1))}
                  className="p-1 hover:text-brand-rose"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-medium font-serif text-lg">{localQuantity}</span>
                <button 
                  onClick={() => setLocalQuantity(localQuantity + 1)}
                  className="p-1 hover:text-brand-rose"
                >
                  <Plus size={18} />
                </button>
              </div>
              <button 
                onClick={() => onAddToCart(product, localQuantity)}
                className="flex-1 bg-brand-text text-white py-4 rounded-full font-medium tracking-widest hover:bg-brand-rose transition-all shadow-xl"
              >
                ADD TO BAG
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-brand-pink/10 rounded-2xl">
                <ShieldCheck className="text-brand-rose" size={20} />
                <span className="text-xs font-medium">Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-brand-pink/10 rounded-2xl">
                <Truck className="text-brand-rose" size={20} />
                <span className="text-xs font-medium">Free Shipping over $75</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-10">
            {['Details', 'Application', 'Key Ingredients'].map((tab) => (
              <div key={tab} className="flex items-center justify-between py-4 border-b border-brand-rose/10 cursor-pointer hover:bg-brand-pink/5 px-2 transition-colors">
                <span className="text-sm font-medium uppercase tracking-widest">{tab}</span>
                <Plus size={16} className="text-brand-rose" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
