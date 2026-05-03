export interface Product {
  id: string;
  name: string;
  category: 'Makeup' | 'Skincare' | 'Haircare' | 'Fragrances';
  price: number;
  image: string;
  description: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
