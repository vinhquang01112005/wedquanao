export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  description: string;
  category: string;
  subCategory: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  inStock: boolean;
  badge?: 'New' | 'Sale' | 'Best Seller';
  details: string[];
  material: string;
  care: string[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export const CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Men',
    slug: 'men',
    image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=1000'
  },
  {
    id: '2',
    name: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000'
  },
  {
    id: '3',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000'
  },
  {
    id: '4',
    name: 'New Season',
    slug: 'new-season',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1000'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Wool Overcoat',
    price: 299,
    salePrice: 249,
    description: 'A timeless silhouette crafted from premium Italian wool blend.',
    category: 'Men',
    subCategory: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1536766768598-e092d3fdcf22?q=80&w=1000',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000'
    ],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    badge: 'Best Seller',
    details: [
      'Relaxed fit',
      'Notched lapels',
      'Button fastening',
      'Fully lined'
    ],
    material: '70% Wool, 30% Polyamide',
    care: ['Dry clean only', 'Do not bleach']
  },
  {
    id: 'p2',
    name: 'Silk Blend Slip Dress',
    price: 159,
    description: 'Elegant and versatile dress for any occasion.',
    category: 'Women',
    subCategory: 'Dresses',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000'
    ],
    colors: [
      { name: 'Champagne', hex: '#F7E7CE' },
      { name: 'Sage', hex: '#BCB88A' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    badge: 'New',
    details: [
      'Adjustable straps',
      'Side slit',
      'Bias cut for a flattering drape'
    ],
    material: '100% Silk',
    care: ['Gentle hand wash', 'Iron on low heat']
  },
  {
    id: 'p3',
    name: 'Minimalist Leather Tote',
    price: 189,
    description: 'Perfect for everyday essentials, crafted from buttery soft leather.',
    category: 'Accessories',
    subCategory: 'Bags',
    images: [
      'https://images.unsplash.com/photo-1544816153-15965566cf6b?q=80&w=1000'
    ],
    colors: [
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['One Size'],
    inStock: true,
    details: [
      'Internal zip pocket',
      'Magnetic closure',
      'Fits 13" laptop'
    ],
    material: '100% Leather',
    care: ['Wipe clean with a damp cloth']
  },
  {
    id: 'p4',
    name: 'Cashmere Crewneck Sweater',
    price: 199,
    salePrice: 149,
    description: 'Ultra-soft cashmere for ultimate warmth and comfort.',
    category: 'Men',
    subCategory: 'Knitwear',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000'
    ],
    colors: [
      { name: 'Light Gray', hex: '#D3D3D3' },
      { name: 'Oatmeal', hex: '#EAE0C8' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    badge: 'Sale',
    details: [
      'Standard fit',
      'Ribbed cuffs and hem',
      'Sustainably sourced'
    ],
    material: '100% Cashmere',
    care: ['Hand wash or dry clean', 'Dry flat']
  },
  {
    id: 'p5',
    name: 'Relaxed Tailored Trousers',
    price: 129,
    description: 'Modern fit trousers for a polished look.',
    category: 'Women',
    subCategory: 'Trousers',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000'
    ],
    colors: [
      { name: 'Stone', hex: '#DEE4E7' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['24', '26', '28', '30'],
    inStock: true,
    details: [
      'High rise',
      'Wide leg',
      'Side pockets'
    ],
    material: 'Wool Blend',
    care: ['Machine wash cold', 'Hang dry']
  },
  {
    id: 'p6',
    name: 'Linen Chore Jacket',
    price: 149,
    description: 'Breathable linen jacket for effortless layering.',
    category: 'Men',
    subCategory: 'Outerwear',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aec16adcd?q=80&w=1000'
    ],
    colors: [
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Cream', hex: '#FFFDD0' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    badge: 'New',
    details: [
      'Three patch pockets',
      'Unlined for lightness',
      'Relaxed fit'
    ],
    material: '100% Linen',
    care: ['Wash cold', 'Tumble dry low']
  }
];

export const FEATURED_COLLECTION: Collection = {
  id: 'c1',
  name: 'Modern Heritage',
  description: 'A curation of timeless pieces reimagined for the contemporary wardrobe. Focus on texture, form, and quality.',
  image: 'https://images.unsplash.com/photo-1445205170230-053b830c6039?q=80&w=2000',
  slug: 'modern-heritage'
};

export const REVIEWS = [
  {
    id: 'r1',
    user: 'Sarah M.',
    rating: 5,
    comment: 'The quality of the wool coat is exceptional. It fits perfectly and feels so luxurious.',
    date: '2024-01-15'
  },
  {
    id: 'r2',
    user: 'David K.',
    rating: 4,
    comment: 'Great minimalist design. The leather tote is exactly what I was looking for.',
    date: '2024-02-10'
  },
  {
    id: 'r3',
    user: 'Elena R.',
    rating: 5,
    comment: 'Beautiful silk dress. The drape is stunning and the color is even better in person.',
    date: '2024-03-05'
  }
];
