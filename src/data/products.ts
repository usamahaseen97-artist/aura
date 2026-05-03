import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Velvet Matte Lipstick',
    category: 'Makeup',
    price: 28,
    image: 'https://images.unsplash.com/photo-1586776993367-185444e17116?q=80&w=1000&auto=format&fit=crop',
    description: 'A creamy, high-pigment lipstick with a long-lasting matte finish that feels weightless on the lips.',
    featured: true
  },
  {
    id: '2',
    name: 'Glow Radiance Serum',
    category: 'Skincare',
    price: 54,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143f2c42?q=80&w=1000&auto=format&fit=crop',
    description: 'An illuminating serum packed with Vitamin C and Hyaluronic acid to deeply hydrate and brighten your complexion.',
    featured: true
  },
  {
    id: '3',
    name: 'Silk nourishing Hair Oil',
    category: 'Haircare',
    price: 42,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1000&auto=format&fit=crop',
    description: 'A lightweight oil that tames frizz and adds a glossy shine while strengthening each hair strand.',
    featured: false
  },
  {
    id: '4',
    name: 'Midnight Rose Parfum',
    category: 'Fragrances',
    price: 85,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
    description: 'A sophisticated blend of Damask rose, patchouli, and vanilla notes for an enchanting evening scent.',
    featured: true
  },
  {
    id: '5',
    name: 'Mineral Tinted Moisturizer',
    category: 'Skincare',
    price: 38,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1000&auto=format&fit=crop',
    description: 'Broad-spectrum SPF 30 combined with light coverage for a natural, "no-makeup" makeup look.',
    featured: false
  },
  {
    id: '6',
    name: 'Sculpting Eye Palette',
    category: 'Makeup',
    price: 45,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000&auto=format&fit=crop',
    description: 'A curated collection of nine neutral shades in buttery matte and shimmering satin finishes.',
    featured: false
  },
  {
    id: '7',
    name: 'Deep Cleansing Clay Mask',
    category: 'Skincare',
    price: 32,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
    description: 'Detoxifies and refines pores with Kaolin clay while maintaining essential skin moisture.',
    featured: false
  },
  {
    id: '8',
    name: 'Botanical Volume Shampoo',
    category: 'Haircare',
    price: 26,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1000&auto=format&fit=crop',
    description: 'Infused with herbal extracts to lift hair from the roots and add natural body and bounce.',
    featured: false
  }
];
