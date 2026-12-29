// Products data with real images
export const products = [
  {
    id: 1,
    sku: 'NR-AW26-01',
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
    fabric: '100% Extra-Fine Australian Merino Wool (19.5 micron, RWS certified).',
    fit: 'Relaxed sculptural fit with a clean ribbed collar and slightly dropped shoulders.',
    care: 'Cold hand wash flat or specialist eco dry clean. Reshape and dry flat away from direct heat.',
    filter: 'tops',
  },
  {
    id: 2,
    sku: 'NR-AW26-02',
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
    fabric: '90% Virgin Wool, 10% Cashmere double-faced woven cloth with cupro sleeve lining.',
    fit: 'Longline architectural cut with structured shoulder pads and concealed horn buttons.',
    care: 'Dry clean only. Store on a wide-shouldered cedar hanger inside a breathable garment bag.',
    filter: 'outerwear',
  },
  {
    id: 3,
    sku: 'NR-AW26-03',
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
    fabric: '72% Triacetate, 28% Recycled Polyester heavyweight Japanese crepe.',
    fit: 'High-rise waist with full-length wide leg and pressed front pleats.',
    care: 'Gentle cold dry clean or steam lightly to preserve the sharp front crease.',
    filter: 'bottoms',
  },
  {
    id: 4,
    sku: 'NR-AW26-04',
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
    fabric: '84% Virgin Wool, 14% Mohair, 2% Elastane outer; 100% Bemberg cupro satin lining.',
    fit: 'Sharp tailored hourglass waist with strong architectural shoulders.',
    care: 'Specialist dry clean only. Brush gently with a soft garment brush between wears.',
    filter: 'tailoring',
  },
  {
    id: 5,
    sku: 'NR-AW26-05',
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
    fabric: '100% Mulberry Silk Charmeuse (22 momme) with French-seamed interior finish.',
    fit: 'True bias cut that drapes naturally along the silhouette.',
    care: 'Cold hand wash inside-out with silk detergent or eco dry clean. Steam on low.',
    filter: 'dresses',
  },
  {
    id: 6,
    sku: 'NR-AW26-06',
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
    fabric: '68% Viscose, 27% Polyamide, 5% Elastane compact Milano knit.',
    fit: 'Close column silhouette with rear walking vent for ease of movement.',
    care: 'Machine wash cold delicate cycle inside garment bag; dry flat.',
    filter: 'dresses',
  },
  {
    id: 7,
    sku: 'NR-AW26-07',
    name: 'Dressed in Silence Gown',
    category: 'Dresses',
    price: 960,
    originalPrice: null,
    image: '/hero.jpg',
    badge: 'New',
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'The signature Autumn / Winter 2026 runway piece. Sculpted ivory silk satin cascades into a dramatic trailing train, balancing sharp bodice seaming with fluid movement.',
    fabric: '100% Heavyweight Bridal Silk Satin with hand-rolled hem.',
    fit: 'Fitted bodice and sleeves flowing into an elongated A-line train.',
    care: 'Specialist couture dry clean only.',
    filter: 'dresses',
  },
  {
    id: 8,
    sku: 'NR-AW26-08',
    name: 'Atelier Tailored Jacket',
    category: 'Tailoring',
    price: 540,
    originalPrice: 680,
    image: '/p4.jpg',
    badge: 'Sale',
    isNew: false,
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A cropped single-button studio jacket with sharp peak lapels and darted waist architecture — designed to pair seamlessly with high-waisted wide-leg trousers.',
    fabric: '100% Super 120s Barathea Wool with full canvas chest construction.',
    fit: 'Slim structured waist with clean hip-skimming hem.',
    care: 'Specialist dry clean only.',
    filter: 'tailoring',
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
