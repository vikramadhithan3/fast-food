export type Category = 'Burgers' | 'Fried Chicken' | 'Pizza' | 'Snacks' | 'Desserts' | 'Beverages';

export interface Nutrition {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  category: Category;
  description: string;
  longDescription: string;
  price: number;
  rating: number;
  image: string;
  gallery: string[];
  ingredients: string[];
  nutrition: Nutrition;
  reviews: Review[];
  tag?: string;
}

export interface CartItem { product: Product; quantity: number; }
export interface Offer { id: number; title: string; code: string; description: string; discount: string; image: string; expires: string; }
