import { Category, Product, Review, Store } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'baggy',
    name: 'Baggys',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
    description: 'Relaxed silhouettes for effortless movement.',
    subcategories: ['Oversized', 'Skater', 'Street']
  },
  {
    id: 'pants',
    name: 'Pants',
    image: 'https://images.unsplash.com/photo-1619470148547-0adbfc64b595?auto=format&fit=crop&q=80&w=800',
    description: 'Technical trousers and precision-cut denim.',
    subcategories: ['Cargo', 'Chinos', 'Techwear']
  },
  {
    id: 'shirts',
    name: 'Shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800',
    description: 'Structured shirts for the modern architect.',
    subcategories: ['Button-down', 'Flannels', 'Formal']
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800',
    description: 'Heavyweight basics with a signature fit.',
    subcategories: ['Graphic', 'Minimal', 'Vintage']
  },
  {
    id: 'shorts',
    name: 'Shorts',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800',
    description: 'Summer essentials without compromise.',
    subcategories: ['Athletic', 'Casual', 'Swims']
  },
  {
    id: 'Hoodies',
    name: 'Hoodies',
    image: 'https://plus.unsplash.com/premium_photo-1673356301340-4522591be5f7?auto=format&fit=crop&q=80&w=800',
    description: 'Foundational layers for 24/7 comfort.',
    subcategories: ['sweater', 'your choice ', 'full-sleeve ']
  },
  {
    id: 'shoes',
    name: 'Shoes',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    description: 'Sculpted footwear finishing every silhouette.',
    subcategories: ['Sneakers', 'Boots', 'Mules']
  }
];

// Helper to generate products with better variety and real images
const generateProducts = () => {
  const products: Product[] = [];
  const cats = ['baggy', 'pants', 'shirts', 't-shirts', 'shorts', 'innerwear', 'shoes'];
  
  // Real high-end fashion image sets from Unsplash
  const imageSets = [
    ['https://images.unsplash.com/photo-1549060279-7e168fcee0c2', 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b'],
    ['https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f'],
    ['https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6', 'https://images.unsplash.com/photo-1475184478110-2382b193ac75'],
    ['https://images.unsplash.com/photo-1509631179647-0177331693ae', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d'],
    ['https://images.unsplash.com/photo-1552374196-1ab2a1c593e8', 'https://images.unsplash.com/photo-1445205170230-053b830c6050'],
    ['https://images.unsplash.com/photo-1469334031218-e382a71b716b', 'https://images.unsplash.com/photo-1483985988355-66d741488f5d'],
    ['https://images.unsplash.com/photo-1525507119028-ed4c629a60a3', 'https://images.unsplash.com/photo-1458538977777-0549b2370168'],
    ['https://images.unsplash.com/photo-1496747611176-843222e1e57c', 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d'],
  ];

  cats.forEach((catId, catIdx) => {
    for (let i = 1; i <= 8; i++) {
      const isNew = i <= 2;
      const imgSet = imageSets[(catIdx + i) % imageSets.length];
      
      products.push({
        id: `${catId}-${i}`,
        name: `Vogue ${catId.charAt(0).toUpperCase() + catId.slice(1)} Edit ${i}`,
        price: 1999 + (catIdx * 300) + (i * 100),
        category: catId,
        images: [
          `${imgSet[0]}?auto=format&fit=crop&q=80&w=800&h=1100`,
          `${imgSet[1]}?auto=format&fit=crop&q=80&w=800&h=1100`
        ],
        description: `Premium tailored ${catId} from our signature 90's Vogue collection. Reimagined street luxury with a focus on silhouette and timeless energy.`,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Forest', hex: '#014421' },
          { name: 'Pomelo', hex: '#F9FFE3' },
          { name: 'Deep Black', hex: '#000000' }
        ],
        newArrival: isNew,
        bestSeller: i === 3
      });
    }
  });

  return products;
};

export const PRODUCTS: Product[] = generateProducts();

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Zayn',
    rating: 5,
    comment: "The quality feels like true high fashion. The Pomelo White shade is stunning.",
    productId: 't-shirts-1',
    productImage: PRODUCTS[0].images[0]
  }
];

export const STORES: Store[] = [
  {
    id: 's1',
    name: 'Vogue Perinthalmanna',
    location: 'Bypass Road, Perinthalmanna, Kerala',
    coordinates: { lat: 10.9754, lng: 76.2238 },
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1200',
    whatsapp: '919000000001',
    status: 'active',
    specialties: ['90s Baggys', 'Editorial Lookbook', 'Styling Lounge']
  },
  {
    id: 's2',
    name: 'Vogue Othukkungal',
    location: 'Main Road, Othukkungal, Kerala',
    coordinates: { lat: 11.0256, lng: 75.9876 },
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
    whatsapp: '919000000002',
    status: 'active',
    specialties: ['Street Luxury', 'Archive Pieces', 'Accessories']
  }
];

export const WHATSAPP_NUMBER = '919000000000';
