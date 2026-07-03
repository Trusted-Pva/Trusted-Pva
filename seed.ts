import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');
  
  // Seed Category
  const category1 = await prisma.category.upsert({
    where: { slug: 'wordpress-themes' },
    update: {},
    create: {
      name: 'WordPress Themes',
      slug: 'wordpress-themes',
      description: 'Premium WordPress themes for various niches.',
    },
  });

  const category2 = await prisma.category.upsert({
    where: { slug: 'ui-kits' },
    update: {},
    create: {
      name: 'UI Kits',
      slug: 'ui-kits',
      description: 'Modern and clean UI kits for Figma and Sketch.',
    },
  });

  // Seed Product
  const product1 = await prisma.product.upsert({
    where: { slug: 'startup-saas-theme' },
    update: {},
    create: {
      name: 'Startup SaaS Theme',
      slug: 'startup-saas-theme',
      categoryId: category1.id,
      images: JSON.stringify(['https://placehold.co/600x400']),
      price: 49.00,
      description: 'A beautiful and responsive theme for SaaS startups.',
      features: JSON.stringify(['Responsive', 'SEO Optimized', 'Fast Loading']),
    },
  });

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
