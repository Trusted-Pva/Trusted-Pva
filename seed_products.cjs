const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const categoriesData = [
    { name: 'CRM Templates', slug: 'crm-templates', description: 'Premium CRM templates for businesses' },
    { name: 'Excel Templates', slug: 'excel-templates', description: 'Advanced Excel spreadsheets' },
    { name: 'Notion Templates', slug: 'notion-templates', description: 'Powerful Notion systems' },
    { name: 'Canva Templates', slug: 'canva-templates', description: 'Beautiful Canva designs' },
    { name: 'Business Documents', slug: 'business-documents', description: 'Professional business docs' },
    { name: 'Marketing Templates', slug: 'marketing-templates', description: 'Marketing resources' },
    { name: 'Finance Templates', slug: 'finance-templates', description: 'Financial planning tools' },
    { name: 'HR Templates', slug: 'hr-templates', description: 'Human resources documents' },
    { name: 'Presentation Templates', slug: 'presentation-templates', description: 'Slide decks and presentations' },
    { name: 'Digital Resources', slug: 'digital-resources', description: 'Other digital assets' },
  ];

  const categories = {};
  for (const cat of categoriesData) {
    let category = await prisma.category.findUnique({ where: { slug: cat.slug } });
    if (!category) {
      category = await prisma.category.create({ data: cat });
    }
    categories[cat.slug] = category;
  }

  const productsData = [
    { name: 'Ultimate Sales CRM', slug: 'ultimate-sales-crm', catSlug: 'crm-templates', price: 49.99, desc: 'A complete sales CRM template.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' },
    { name: 'Real Estate CRM System', slug: 'real-estate-crm', catSlug: 'crm-templates', price: 59.99, desc: 'Manage your real estate pipeline.', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80' },
    { name: 'Freelancer Client Manager', slug: 'freelancer-client-manager', catSlug: 'crm-templates', price: 29.99, desc: 'CRM tailored for freelancers.', img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80' },
    
    { name: 'Advanced Financial Tracker', slug: 'advanced-financial-tracker', catSlug: 'excel-templates', price: 19.99, desc: 'Track your finances efficiently.', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80' },
    { name: 'Inventory Management System', slug: 'inventory-management', catSlug: 'excel-templates', price: 39.99, desc: 'Keep track of your stock.', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80' },
    { name: 'Project Gantt Chart', slug: 'project-gantt-chart', catSlug: 'excel-templates', price: 24.99, desc: 'Plan your projects visually.', img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80' },

    { name: 'Second Brain System', slug: 'second-brain-system', catSlug: 'notion-templates', price: 89.99, desc: 'Organize your entire life.', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80' },
    { name: 'Content Creator Planner', slug: 'content-creator-planner', catSlug: 'notion-templates', price: 34.99, desc: 'Plan your social media content.', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80' },
    { name: 'Student OS', slug: 'student-os', catSlug: 'notion-templates', price: 29.99, desc: 'The ultimate dashboard for students.', img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80' },

    { name: 'Instagram Engagement Bundle', slug: 'instagram-engagement', catSlug: 'canva-templates', price: 15.99, desc: 'Boost your Instagram engagement.', img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80' },
    { name: 'Real Estate Social Kit', slug: 'real-estate-social-kit', catSlug: 'canva-templates', price: 24.99, desc: 'Social media kit for realtors.', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
    { name: 'Minimalist Presentation', slug: 'minimalist-presentation', catSlug: 'canva-templates', price: 19.99, desc: 'A clean presentation template.', img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80' },

    { name: 'Standard Business Plan', slug: 'standard-business-plan', catSlug: 'business-documents', price: 49.99, desc: 'A comprehensive business plan template.', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80' },
    { name: 'SaaS Pitch Deck', slug: 'saas-pitch-deck', catSlug: 'business-documents', price: 59.99, desc: 'Pitch deck template for SaaS startups.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
    { name: 'Freelance Contract Bundle', slug: 'freelance-contract', catSlug: 'business-documents', price: 29.99, desc: 'Legally binding contracts for freelancers.', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80' },

    { name: 'SEO Strategy Planner', slug: 'seo-strategy-planner', catSlug: 'marketing-templates', price: 39.99, desc: 'Plan your SEO campaigns effectively.', img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80' },
    { name: 'Email Marketing Swipe File', slug: 'email-swipe-file', catSlug: 'marketing-templates', price: 19.99, desc: 'High-converting email templates.', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
    { name: 'Ad Campaign Tracker', slug: 'ad-campaign-tracker', catSlug: 'marketing-templates', price: 24.99, desc: 'Track your ad spend and ROI.', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },

    { name: 'Startup Financial Model', slug: 'startup-financial-model', catSlug: 'finance-templates', price: 99.99, desc: 'Complete financial modeling for startups.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' },
    { name: 'Personal Budget Pro', slug: 'personal-budget-pro', catSlug: 'finance-templates', price: 14.99, desc: 'Manage your personal finances.', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80' },
    { name: 'Cash Flow Forecaster', slug: 'cash-flow-forecaster', catSlug: 'finance-templates', price: 34.99, desc: 'Forecast your business cash flow.', img: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80' },

    { name: 'Employee Onboarding Kit', slug: 'employee-onboarding', catSlug: 'hr-templates', price: 49.99, desc: 'Streamline your onboarding process.', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80' },
    { name: 'Performance Review Pack', slug: 'performance-review', catSlug: 'hr-templates', price: 29.99, desc: 'Templates for employee evaluations.', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80' },
    { name: 'Company Policy Handbook', slug: 'company-handbook', catSlug: 'hr-templates', price: 59.99, desc: 'A complete employee handbook template.', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80' },

    { name: 'Investor Pitch Deck', slug: 'investor-pitch-deck', catSlug: 'presentation-templates', price: 49.99, desc: 'Raise capital with this pitch deck.', img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80' },
    { name: 'Corporate Overview Deck', slug: 'corporate-overview', catSlug: 'presentation-templates', price: 39.99, desc: 'Present your company professionally.', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80' },
    { name: 'Webinar Presentation Kit', slug: 'webinar-presentation', catSlug: 'presentation-templates', price: 29.99, desc: 'High-converting webinar slides.', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80' },

    { name: 'Ultimate Icon Pack', slug: 'ultimate-icon-pack', catSlug: 'digital-resources', price: 24.99, desc: '5000+ vector icons.', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80' },
    { name: 'Premium Fonts Bundle', slug: 'premium-fonts', catSlug: 'digital-resources', price: 49.99, desc: 'A collection of premium fonts.', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80' },
    { name: 'Social Media Mockups', slug: 'social-media-mockups', catSlug: 'digital-resources', price: 19.99, desc: 'High-res mockups for social media.', img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80' },
  ];

  for (const prod of productsData) {
    const existing = await prisma.product.findUnique({ where: { slug: prod.slug } });
    if (!existing) {
      await prisma.product.create({
        data: {
          name: prod.name,
          slug: prod.slug,
          categoryId: categories[prod.catSlug].id,
          price: prod.price,
          description: prod.desc,
          images: prod.img, // Using images field for the main image
        }
      });
    }
  }

  console.log('Seed complete.');
}

main().catch(console.error).finally(() => prisma.$disconnect());
