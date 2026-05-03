import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard = ({ product, onClick }: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand-pink/20 mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-full px-4">
          <button className="w-full bg-white/90 backdrop-blur-md text-brand-text py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg">
            Quick View
          </button>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-brand-rose font-bold">{product.category}</p>
        <h3 className="font-serif text-lg group-hover:text-brand-rose transition-colors">{product.name}</h3>
        <p className="font-medium tracking-tight text-sm text-gray-700">${product.price}</p>
      </div>
    </motion.div>
  );
};
