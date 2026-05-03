import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
  onShopClick: () => void;
}

export const Header = ({ cartItemsCount, onCartClick, onHomeClick, onShopClick }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-nude/80 backdrop-blur-md border-b border-brand-rose/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button className="p-2 md:hidden">
          <Menu size={24} />
        </button>

        <button 
          onClick={onHomeClick}
          className="text-2xl font-serif font-bold tracking-tight text-brand-text hover:opacity-80 transition-opacity"
        >
          LUMIÈRE
        </button>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-wider">
          <button onClick={onHomeClick} className="hover:text-brand-rose transition-colors">Home</button>
          <button onClick={onShopClick} className="hover:text-brand-rose transition-colors">Shop</button>
          <button className="hover:text-brand-rose transition-colors opacity-50 cursor-not-allowed">About</button>
          <button className="hover:text-brand-rose transition-colors opacity-50 cursor-not-allowed">Journal</button>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-brand-pink rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button 
            onClick={onCartClick}
            className="p-2 hover:bg-brand-pink rounded-full transition-colors relative"
          >
            <ShoppingBag size={20} />
            {cartItemsCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-brand-rose text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold"
              >
                {cartItemsCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
