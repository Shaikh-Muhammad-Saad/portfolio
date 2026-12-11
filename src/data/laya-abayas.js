import screenshots from './laya-abayas-screenshots.json';

const imageDirectory = '/assets/images/projects/laya-abayas';

export const layaAbayas = {
  name: 'LAYA Abayas',
  slug: 'laya-abayas',
  category: 'Fashion E-commerce',
  info: 'Bilingual fashion storefront and merchant workspace for a UAE boutique',
  description:
    'LAYA is an Arabic and English online boutique for abayas, inner dresses and shaylas. Shoppers can compare fabrics and garment measurements, choose a colour, width and finished length, and check delivery to their area before ordering. The same garment variant follows the order through checkout, packing, delivery and size exchanges. Built with React, Vite and Supabase, LAYA gives the store owner a view of sales and inventory, while editors, warehouse staff, customer care and finance each work from a dashboard tailored to their role. The gallery follows these workflows using fictional boutique records.',
  bannerImage: `${imageDirectory}/store-01-home.webp`,
  bannerSize: [1440, 1000],
  images: screenshots.map(([filename, caption]) => ({
    src: `${imageDirectory}/${filename}.webp`,
    caption,
  })),
};
