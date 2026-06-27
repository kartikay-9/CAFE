export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  categories: string[]; // e.g. ['chinese', 'snacks']
  isVeg: boolean;
  badge?: {
    text: string;
    type: 'popular' | 'signature' | 'barista' | 'new';
  };
}

export interface Category {
  id: string;
  name: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  avatarBg: string;
  role: string;
  comment: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  aspect: 'square' | 'video' | 'portrait' | 'wide';
}

