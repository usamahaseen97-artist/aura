import { motion } from 'motion/react';

const categories = ['Makeup', 'Skincare', 'Haircare', 'Fragrances'];

interface CategoryBarProps {
  onSelect: (category: string) => void;
  activeCategory?: string;
}

export const CategoryBar = ({ onSelect, activeCategory }: CategoryBarProps) => {
  return (
    <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
      <button 
        onClick={() => onSelect('All')}
        className={`px-8 py-3 rounded-full text-xs font-medium uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${
          activeCategory === 'All' ? 'bg-brand-text text-white shadow-lg' : 'bg-white hover:bg-brand-pink border border-brand-rose/20'
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button 
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-8 py-3 rounded-full text-xs font-medium uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${
            activeCategory === cat ? 'bg-brand-text text-white shadow-lg' : 'bg-white hover:bg-brand-pink border border-brand-rose/20'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
