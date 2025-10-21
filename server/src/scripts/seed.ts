import { initializeDatabase } from '../db/schema.js';
import db from '../db/schema.js';

const categories = [
  'T-Shirts',
  'Hoodies',
  'Caps & Hats',
  'Bags & Totes',
  'Mugs & Drinkware',
  'Tech Accessories',
  'Office Supplies',
  'Pens & Writing',
  'Notebooks',
  'Apparel',
];

const baseProducts = [
  // T-Shirts
  { name: 'Classic Cotton T-Shirt', category: 'T-Shirts', basePrice: 12.99, description: 'Soft cotton t-shirt perfect for custom logos' },
  { name: 'Premium Polo Shirt', category: 'T-Shirts', basePrice: 24.99, description: 'Professional polo with embroidery area' },
  { name: 'Performance Athletic Tee', category: 'T-Shirts', basePrice: 18.99, description: 'Moisture-wicking sports t-shirt' },
  { name: 'V-Neck T-Shirt', category: 'T-Shirts', basePrice: 14.99, description: 'Stylish v-neck tee for custom branding' },
  { name: 'Long Sleeve Crew', category: 'T-Shirts', basePrice: 19.99, description: 'Long sleeve cotton crew neck' },

  // Hoodies
  { name: 'Pullover Hoodie', category: 'Hoodies', basePrice: 34.99, description: 'Warm pullover hoodie with front pocket' },
  { name: 'Zip-Up Hoodie', category: 'Hoodies', basePrice: 39.99, description: 'Full-zip hoodie with custom design area' },
  { name: 'Athletic Hoodie', category: 'Hoodies', basePrice: 44.99, description: 'Performance hoodie for active wear' },

  // Caps & Hats
  { name: 'Baseball Cap', category: 'Caps & Hats', basePrice: 15.99, description: 'Classic baseball cap with front logo area' },
  { name: 'Trucker Hat', category: 'Caps & Hats', basePrice: 12.99, description: 'Mesh back trucker hat' },
  { name: 'Beanie', category: 'Caps & Hats', basePrice: 11.99, description: 'Warm knit beanie for cold weather' },
  { name: 'Bucket Hat', category: 'Caps & Hats', basePrice: 16.99, description: 'Trendy bucket hat style' },

  // Bags & Totes
  { name: 'Canvas Tote Bag', category: 'Bags & Totes', basePrice: 8.99, description: 'Eco-friendly canvas tote with large print area' },
  { name: 'Drawstring Backpack', category: 'Bags & Totes', basePrice: 6.99, description: 'Lightweight drawstring bag' },
  { name: 'Laptop Bag', category: 'Bags & Totes', basePrice: 29.99, description: 'Padded laptop bag with custom logo area' },
  { name: 'Messenger Bag', category: 'Bags & Totes', basePrice: 34.99, description: 'Professional messenger bag' },

  // Mugs & Drinkware
  { name: 'Ceramic Coffee Mug', category: 'Mugs & Drinkware', basePrice: 9.99, description: '11oz ceramic mug with full wrap design' },
  { name: 'Stainless Steel Tumbler', category: 'Mugs & Drinkware', basePrice: 19.99, description: 'Insulated 20oz tumbler' },
  { name: 'Water Bottle', category: 'Mugs & Drinkware', basePrice: 14.99, description: 'BPA-free water bottle with logo area' },
  { name: 'Travel Mug', category: 'Mugs & Drinkware', basePrice: 16.99, description: 'Insulated travel mug with lid' },

  // Tech Accessories
  { name: 'Phone Case', category: 'Tech Accessories', basePrice: 12.99, description: 'Custom printed phone case' },
  { name: 'USB Flash Drive', category: 'Tech Accessories', basePrice: 8.99, description: '16GB USB drive with logo engraving' },
  { name: 'Wireless Charger', category: 'Tech Accessories', basePrice: 24.99, description: 'Qi wireless charging pad' },
  { name: 'PopSocket', category: 'Tech Accessories', basePrice: 5.99, description: 'Phone grip with custom design' },

  // Office Supplies
  { name: 'Desk Organizer', category: 'Office Supplies', basePrice: 18.99, description: 'Bamboo desk organizer' },
  { name: 'Mouse Pad', category: 'Office Supplies', basePrice: 7.99, description: 'Large mouse pad with custom print' },
  { name: 'Sticky Notes Set', category: 'Office Supplies', basePrice: 4.99, description: 'Custom branded sticky notes' },

  // Pens & Writing
  { name: 'Ballpoint Pen', category: 'Pens & Writing', basePrice: 1.99, description: 'Classic pen with logo imprint' },
  { name: 'Metal Pen Set', category: 'Pens & Writing', basePrice: 12.99, description: 'Premium metal pen set' },
  { name: 'Stylus Pen', category: 'Pens & Writing', basePrice: 5.99, description: 'Dual-purpose stylus and pen' },

  // Notebooks
  { name: 'Spiral Notebook', category: 'Notebooks', basePrice: 6.99, description: 'Wire-bound notebook with custom cover' },
  { name: 'Hardcover Journal', category: 'Notebooks', basePrice: 14.99, description: 'Premium hardcover journal' },
  { name: 'Leather Portfolio', category: 'Notebooks', basePrice: 29.99, description: 'Professional leather portfolio' },
];

const generateDesignTemplate = (category: string) => {
  const templates: any = {
    'T-Shirts': {
      version: '5.3.0',
      objects: [
        {
          type: 'rect',
          left: 150,
          top: 100,
          width: 200,
          height: 200,
          fill: 'transparent',
          stroke: '#ddd',
          strokeWidth: 2,
          strokeDashArray: [5, 5],
          selectable: false,
          id: 'design-area-1',
          name: 'Front Center',
        },
      ],
    },
    'Mugs & Drinkware': {
      version: '5.3.0',
      objects: [
        {
          type: 'rect',
          left: 50,
          top: 50,
          width: 300,
          height: 150,
          fill: 'transparent',
          stroke: '#ddd',
          strokeWidth: 2,
          strokeDashArray: [5, 5],
          selectable: false,
          id: 'design-area-1',
          name: 'Wrap Area',
        },
      ],
    },
    'Caps & Hats': {
      version: '5.3.0',
      objects: [
        {
          type: 'rect',
          left: 100,
          top: 80,
          width: 150,
          height: 80,
          fill: 'transparent',
          stroke: '#ddd',
          strokeWidth: 2,
          strokeDashArray: [5, 5],
          selectable: false,
          id: 'design-area-1',
          name: 'Front Logo',
        },
      ],
    },
    default: {
      version: '5.3.0',
      objects: [
        {
          type: 'rect',
          left: 100,
          top: 100,
          width: 200,
          height: 150,
          fill: 'transparent',
          stroke: '#ddd',
          strokeWidth: 2,
          strokeDashArray: [5, 5],
          selectable: false,
          id: 'design-area-1',
          name: 'Design Area',
        },
      ],
    },
  };

  return templates[category] || templates.default;
};

const seedProducts = () => {
  console.log('Seeding database with products...');

  const colors = ['White', 'Black', 'Navy', 'Red', 'Royal Blue', 'Gray', 'Forest Green', 'Maroon'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  let productCount = 0;
  const stmt = db.prepare(`
    INSERT INTO products (name, sku, description, category, price, image_url, thumbnail_url, design_template, design_areas, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Generate variations for each base product
  for (const baseProduct of baseProducts) {
    // For apparel, create color and size variations
    if (['T-Shirts', 'Hoodies', 'Apparel'].includes(baseProduct.category)) {
      for (const color of colors) {
        for (const size of sizes) {
          const sku = `${baseProduct.name.substring(0, 3).toUpperCase()}-${color.substring(0, 3).toUpperCase()}-${size}`;
          const name = `${baseProduct.name} - ${color} - ${size}`;
          const price = baseProduct.basePrice + (Math.random() * 5 - 2.5); // Price variation
          const imageUrl = `/images/products/${baseProduct.category.toLowerCase().replace(/\s+/g, '-')}/${sku}.jpg`;
          const thumbnailUrl = `/images/products/${baseProduct.category.toLowerCase().replace(/\s+/g, '-')}/${sku}-thumb.jpg`;
          const designTemplate = JSON.stringify(generateDesignTemplate(baseProduct.category));
          const designAreas = JSON.stringify([{ id: 'design-area-1', name: 'Main Design Area' }]);
          const stock = Math.floor(Math.random() * 100) + 50;

          stmt.run(name, sku, baseProduct.description, baseProduct.category, price, imageUrl, thumbnailUrl, designTemplate, designAreas, stock);
          productCount++;
        }
      }
    } else if (baseProduct.category === 'Caps & Hats') {
      // For caps, create color variations
      for (const color of colors) {
        const sku = `${baseProduct.name.substring(0, 3).toUpperCase()}-${color.substring(0, 3).toUpperCase()}-${productCount}`;
        const name = `${baseProduct.name} - ${color}`;
        const price = baseProduct.basePrice + (Math.random() * 3 - 1.5);
        const imageUrl = `/images/products/caps/${sku}.jpg`;
        const thumbnailUrl = `/images/products/caps/${sku}-thumb.jpg`;
        const designTemplate = JSON.stringify(generateDesignTemplate(baseProduct.category));
        const designAreas = JSON.stringify([{ id: 'design-area-1', name: 'Front Logo' }]);
        const stock = Math.floor(Math.random() * 80) + 40;

        stmt.run(name, sku, baseProduct.description, baseProduct.category, price, imageUrl, thumbnailUrl, designTemplate, designAreas, stock);
        productCount++;
      }
    } else {
      // For other products, create multiple variations
      const variations = baseProduct.category === 'Mugs & Drinkware' ? 20 : 15;
      for (let i = 0; i < variations; i++) {
        const sku = `${baseProduct.name.substring(0, 3).toUpperCase()}-${baseProduct.category.substring(0, 3).toUpperCase()}-${productCount}-${i}`;
        const name = `${baseProduct.name} ${i > 0 ? `- Style ${i + 1}` : ''}`;
        const price = baseProduct.basePrice + (Math.random() * 4 - 2);
        const imageUrl = `/images/products/${baseProduct.category.toLowerCase().replace(/\s+/g, '-')}/${sku}.jpg`;
        const thumbnailUrl = `/images/products/${baseProduct.category.toLowerCase().replace(/\s+/g, '-')}/${sku}-thumb.jpg`;
        const designTemplate = JSON.stringify(generateDesignTemplate(baseProduct.category));
        const designAreas = JSON.stringify([{ id: 'design-area-1', name: 'Design Area' }]);
        const stock = Math.floor(Math.random() * 100) + 30;

        stmt.run(name, sku, baseProduct.description, baseProduct.category, price, imageUrl, thumbnailUrl, designTemplate, designAreas, stock);
        productCount++;
      }
    }
  }

  console.log(`✓ Successfully seeded ${productCount} products`);
};

// Initialize and seed
initializeDatabase();
seedProducts();

console.log('Database seeding complete!');
process.exit(0);
