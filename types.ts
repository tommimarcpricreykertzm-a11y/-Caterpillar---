export type Language = 'zh' | 'en';

export interface LocalizedString {
  zh: string;
  en: string;
}

export interface Product {
  id: string;
  name: string; // Model names are usually international
  category: ProductCategory;
  price: number;
  description: LocalizedString;
  specs: {
    zh: Record<string, string>;
    en: Record<string, string>;
  };
  imageUrl: string;
}

export enum ProductCategory {
  EXCAVATOR = 'EXCAVATOR',
  DOZER = 'DOZER',
  TRUCK = 'TRUCK',
  LOADER = 'LOADER',
  DRILL = 'DRILL',
  POWER = 'POWER',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
