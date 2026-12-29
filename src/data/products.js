// Products data with real images
export const products = [
  {
    id: 1,
    name: 'Merino Turtleneck',
    category: 'Knitwear',
    price: 285,
    originalPrice: null,
    image: '/p1.jpg',
    badge: 'Bestseller',
    isNew: false,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Crafted from ultra-fine merino wool, this turtleneck embodies understated luxury. The relaxed fit and clean silhouette make it the foundation of a modern wardrobe. Naturally temperature-regulating and incredibly soft against the skin.',
    filter: 'tops',
  },
  {
    id: 2,
    name: 'Structured Wool Coat',
    category: 'Outerwear',
    price: 890,
    originalPrice: 1200,
    image: '/p2.jpg',
    badge: 'Sale',
    isNew: false,
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A masterpiece in tailoring — this double-faced wool coat features a clean mandarin collar, hidden button placket, and impeccably structured shoulders. The mid-calf length and lean silhouette channel pure architectural elegance.',
    filter: 'outerwear',
  },
  {
    id: 3,
    name: 'Wide-Leg Trousers',
    category: 'Bottoms',
    price: 340,
    originalPrice: null,
    image: '/p3.jpg',
    badge: null,
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Cut from a fluid crepe fabric, these high-waisted wide-leg trousers create an elongated, sculptural silhouette. The deep side pockets and crisp centre crease speak to thoughtful, precision tailoring.',
    filter: 'bottoms',
  },
  {
    id: 4,
    name: 'Power Blazer',
    category: 'Tailoring',
    price: 620,
    originalPrice: null,
    image: '/p4.jpg',
    badge: 'New',
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Our signature power blazer is defined by its sharply tailored silhouette, exaggerated shoulders, and ultra-precise seaming. Crafted from a heavyweight wool-blend with a smooth satin lining — commanding presence, effortless authority.',
    filter: 'tailoring',
  },
  {
    id: 5,
    name: 'Silk Slip Dress',
    category: 'Dresses',
    price: 480,
    originalPrice: null,
    image: '/p5.jpg',
    badge: 'New',
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Bias-cut from liquid silk charmeuse, this floor-length slip dress skims the body with effortless grace. The open back, delicate spaghetti straps, and subtle slit elevate it from day to evening with one accessory swap.',
    filter: 'dresses',
  },
  {
    id: 6,
    name: 'Column Midi Dress',
    category: 'Dresses',
    price: 395,
    originalPrice: null,
    image: '/p1.jpg',
    badge: null,
    isNew: false,
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A sleek column dress rendered in dense ponte fabric — perfectly structured to move with you. The subtle boatneck and three-quarter sleeves make this the most polished piece in your wardrobe.',
    filter: 'dresses',
  },
];

export const categories = [
  'All',
  'New Arrivals',
  'Tops',
  'Bottoms',
  'Outerwear',
  'Tailoring',
  'Dresses',
  'Sale',
];

export function filterProducts(items, activeFilter) {
  switch (activeFilter) {
    case 'New Arrivals':
      return items.filter((p) => p.isNew || p.badge === 'New');
    case 'Sale':
      return items.filter((p) => Boolean(p.originalPrice) || p.badge === 'Sale');
    case 'Tops':
      return items.filter((p) => p.filter === 'tops');
    case 'Bottoms':
      return items.filter((p) => p.filter === 'bottoms');
    case 'Outerwear':
      return items.filter((p) => p.filter === 'outerwear');
    case 'Tailoring':
      return items.filter((p) => p.filter === 'tailoring');
    case 'Dresses':
      return items.filter((p) => p.filter === 'dresses');
    case 'All':
    default:
      return items;
  }
}
