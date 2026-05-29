// Mock product database — 60 products across 8 categories

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '💻', color: '#2874f0' },
  { id: 'fashion', name: 'Fashion', icon: '👗', color: '#ff6b9d' },
  { id: 'mobiles', name: 'Mobiles', icon: '📱', color: '#00b4d8' },
  { id: 'home', name: 'Home & Kitchen', icon: '🏠', color: '#f77f00' },
  { id: 'sports', name: 'Sports', icon: '⚽', color: '#26a541' },
  { id: 'beauty', name: 'Beauty', icon: '💄', color: '#e040fb' },
  { id: 'books', name: 'Books', icon: '📚', color: '#795548' },
  { id: 'toys', name: 'Toys', icon: '🧸', color: '#ff9800' },
];

const BRANDS = {
  electronics: ['Samsung', 'LG', 'Sony', 'Dell', 'HP', 'Apple', 'Lenovo'],
  mobiles: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'OPPO'],
  fashion: ['Levi\'s', 'Nike', 'Adidas', 'Zara', 'H&M', 'Puma', 'Allen Solly'],
  home: ['Prestige', 'Philips', 'Bajaj', 'Bosch', 'IFB', 'Whirlpool'],
  sports: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Decathlon', 'Wilson'],
  beauty: ['Lakme', 'Maybelline', 'L\'Oreal', 'MAC', 'Nykaa', 'Himalaya'],
  books: ['Penguin', 'Harper Collins', 'Oxford', 'Pearson', 'Scholastic'],
  toys: ['LEGO', 'Hot Wheels', 'Barbie', 'Funskool', 'Fisher-Price'],
};

// Unsplash image collections per category
const IMAGES = {
  electronics: [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80',
    'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
    'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&q=80',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&q=80',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80',
  ],
  mobiles: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80',
    'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80',
    'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
    'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=80',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80',
  ],
  fashion: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80',
    'https://images.unsplash.com/photo-1542060748-10c28b62716f?w=400&q=80',
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80',
    'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80',
  ],
  home: [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
    'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=400&q=80',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&q=80',
    'https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=400&q=80',
  ],
  sports: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=400&q=80',
    'https://images.unsplash.com/photo-1514994667-4e5573e43a06?w=400&q=80',
    'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=400&q=80',
    'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80',
    'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?w=400&q=80',
  ],
  beauty: [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
    'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&q=80',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80',
    'https://images.unsplash.com/photo-1567721913486-6585f069b3ac?w=400&q=80',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
    'https://images.unsplash.com/photo-1586495777744-4e6232bf12ef?w=400&q=80',
    'https://images.unsplash.com/photo-1631390243312-26a9fb0a9e9d?w=400&q=80',
    'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80',
  ],
  books: [
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80',
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80',
    'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&q=80',
  ],
  toys: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80',
    'https://images.unsplash.com/photo-1560361429-f9b3e0f1aab6?w=400&q=80',
    'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&q=80',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&q=80',
  ],
};

const PRODUCT_NAMES = {
  electronics: [
    'Ultra 4K Smart LED TV 55"', 'Wireless Noise-Cancelling Headphones', 'Mechanical Gaming Keyboard',
    'Gaming Mouse Pro 16000 DPI', 'Portable Bluetooth Speaker', 'USB-C Hub 7-in-1',
    'Webcam Full HD 1080p', 'Curved Gaming Monitor 27"',
  ],
  mobiles: [
    'iPhone 15 Pro Max 256GB', 'Samsung Galaxy S24 Ultra', 'OnePlus 12 5G 256GB',
    'Xiaomi 14 Pro 512GB', 'Realme GT 5 Pro', 'Vivo X100 Pro 5G',
    'Google Pixel 8 Pro', 'OPPO Find X7 Ultra',
  ],
  fashion: [
    'Classic Denim Jacket Men\'s', 'Floral Summer Dress', 'Slim Fit Chino Trousers',
    'Premium Cotton T-Shirt Pack', 'High-Waist Yoga Pants', 'Oversized Hoodie',
    'Ethnic Kurta Set Women\'s', 'Formal Oxford Dress Shirt',
  ],
  home: [
    'Non-Stick Cookware Set 5pc', 'Air Fryer 4.5L Digital', 'Robot Vacuum Cleaner',
    'Instant Water Heater 3L', 'Mixer Grinder 750W', 'Induction Cooktop 2000W',
    'Storage Ottoman Bench', 'LED Desk Lamp with USB',
  ],
  sports: [
    'Running Shoes Men Pro', 'Yoga Mat Premium 6mm', 'Resistance Bands Set 5pc',
    'Football Size 5 Pro', 'Adjustable Dumbbell Set', 'Cycling Helmet MTB',
    'Tennis Racket Carbon', 'Jump Rope Speed',
  ],
  beauty: [
    'Foundation SPF 30 Long-wear', 'Vitamin C Serum 20%', 'Retinol Night Cream',
    'Matte Lipstick Collection', 'Eyeshadow Palette 12 Shades', 'Perfume Eau de Toilette 100ml',
    'Hair Mask Keratin Treatment', 'Sunscreen SPF 50+ PA+++',
  ],
  books: [
    'Atomic Habits — James Clear', 'The Alchemist — Paulo Coelho', 'Rich Dad Poor Dad',
    'Zero to One — Peter Thiel', 'Sapiens — Yuval Noah Harari', 'The Psychology of Money',
  ],
  toys: [
    'LEGO City Police Station 743pcs', 'Remote Control Monster Truck', 'Building Blocks 1000pcs',
    'Board Game Family Edition', 'Doll House Deluxe Set', 'Science Kit Experiments',
  ],
};

let idCounter = 1;

function generateProducts(category, count) {
  const names = PRODUCT_NAMES[category] || [];
  const brands = BRANDS[category] || ['Generic'];
  const imgs = IMAGES[category] || [];

  return names.slice(0, count).map((name, i) => {
    const mrp = Math.round((Math.random() * 50000 + 500) / 100) * 100;
    const discountPct = Math.round(Math.random() * 50 + 10);
    const price = Math.round(mrp * (1 - discountPct / 100) / 100) * 100;
    const rating = +(Math.random() * 1.5 + 3.5).toFixed(1);
    const reviews = Math.floor(Math.random() * 15000 + 200);

    return {
      id: idCounter++,
      name,
      category,
      brand: brands[i % brands.length],
      price,
      mrp,
      discount: discountPct,
      rating,
      reviews,
      image: imgs[i % imgs.length],
      images: [
        imgs[i % imgs.length],
        imgs[(i + 1) % imgs.length],
        imgs[(i + 2) % imgs.length],
      ],
      inStock: Math.random() > 0.1,
      isNew: Math.random() > 0.75,
      isFeatured: Math.random() > 0.7,
      freeDelivery: Math.random() > 0.4,
      description: `Premium quality ${name} from ${brands[i % brands.length]}. Built for performance, designed for style. Features top-tier materials and cutting-edge technology that delivers exceptional results. Perfect for everyday use.`,
      highlights: [
        `Brand: ${brands[i % brands.length]}`,
        `Category: ${CATEGORIES.find(c => c.id === category)?.name}`,
        `Rating: ${rating} ★ (${reviews.toLocaleString()} reviews)`,
        'Warranty: 1 Year Manufacturer Warranty',
      ].slice(0, 4),
      seller: ['RetailNet', 'ShopMax', 'Mega Store', 'QuickBuy', 'TechWorld'][Math.floor(Math.random() * 5)],
    };
  });
}

export const PRODUCTS = [
  ...generateProducts('electronics', 8),
  ...generateProducts('mobiles', 8),
  ...generateProducts('fashion', 8),
  ...generateProducts('home', 8),
  ...generateProducts('sports', 8),
  ...generateProducts('beauty', 8),
  ...generateProducts('books', 6),
  ...generateProducts('toys', 6),
];

export { CATEGORIES, BRANDS };

export const FLASH_SALE_PRODUCTS = PRODUCTS.filter(p => p.discount >= 35).slice(0, 8);
export const FEATURED_PRODUCTS = PRODUCTS.filter(p => p.isFeatured).slice(0, 10);
export const NEW_ARRIVALS = PRODUCTS.filter(p => p.isNew).slice(0, 8);

export function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

export function getProductsByCategory(category) {
  return PRODUCTS.filter(p => p.category === category);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
}

export const HERO_BANNERS = [
  {
    id: 1,
    title: 'Summer Sale',
    subtitle: 'Up to 80% OFF on Electronics',
    cta: 'Shop Now',
    link: '/products?category=electronics',
    gradient: 'linear-gradient(135deg, #0f3460 0%, #16213e 40%, #1a1a2e 100%)',
    accent: '#2874f0',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
    tag: 'Limited Time',
  },
  {
    id: 2,
    title: 'New Season',
    subtitle: 'Explore Latest Fashion Trends',
    cta: 'Explore',
    link: '/products?category=fashion',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accent: '#ff6b9d',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    tag: 'New Arrivals',
  },
  {
    id: 3,
    title: 'Mobile Fest',
    subtitle: 'Top Smartphones at Best Prices',
    cta: 'View Deals',
    link: '/products?category=mobiles',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accent: '#00b4d8',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    tag: 'Best Deals',
  },
  {
    id: 4,
    title: 'Home Makeover',
    subtitle: 'Transform Your Living Space',
    cta: 'Discover',
    link: '/products?category=home',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    accent: '#f77f00',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    tag: 'Top Picks',
  },
];
