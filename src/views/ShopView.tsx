import { useState } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { CategoryBar } from '../components/CategoryBar';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ShopViewProps {
  initialCategory?: string;
  onProductClick: (product: Product) => void;
}

export const ShopView = ({ initialCategory = 'All', onProductClick }: ShopViewProps) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-12">
      <div className="space-y-4">
        <span className="text-brand-rose text-xs font-bold uppercase tracking-[0.3em]">Collections</span>
        <h1 className="text-5xl">Our Products</h1>
      </div>

      <CategoryBar 
        activeCategory={activeCategory} 
        onSelect={setActiveCategory} 
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} onClick={onProductClick} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No products found in this category.
        </div>
      )}
    </div>
  );
};
