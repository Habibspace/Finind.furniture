export type PageId = 'home' | 'catalogue' | 'rooms' | 'about' | 'materials' | 'contact';

export interface Product {
  id: string;
  number: string;
  name: string;
  category: 'chairs' | 'tables' | 'sofas' | 'storage' | 'beds' | 'bedsides' | 'lighting' | 'objects';
  categoryLabel: string;
  specs: string;
  dimensions: string;
  materials: string;
  price: number;
  leadTime: string;
  inStock: boolean;
  image: string;
  description: string;
  designer: string;
  finish: string;
}

export interface Hotspot {
  id: string;
  productId: string;
  name: string;
  spec: string;
  price: number;
  xPercent: number; // e.g. 35 for 35% from left
  yPercent: number; // e.g. 48 for 48% from top
}

export interface RoomScene {
  id: string;
  title: string;
  location: string;
  date: string;
  image: string;
  hotspots: Hotspot[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFinish?: string;
}
