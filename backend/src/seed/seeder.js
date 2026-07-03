import { sequelize, User, Category, Product, Voucher, Banner, Blog, Showroom } from '../models/index.js';
import bcrypt from 'bcryptjs';

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connected. Syncing models...');
    await sequelize.sync({ force: true });
    console.log('Database models synced.');

    // 1. Create Admin & User
    console.log('Seeding Users...');
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const hashedUserPassword = await bcrypt.hash('user123', 10);
    
    await User.create({
      name: 'Admin User',
      email: 'admin@furniture.com',
      password: hashedAdminPassword,
      role: 'admin'
    });

    const standardUser = await User.create({
      name: 'John Doe',
      email: 'john@gmail.com',
      password: hashedUserPassword,
      role: 'user'
    });

    // 2. Create Categories
    console.log('Seeding Categories...');
    const livingRoom = await Category.create({
      name: 'Living Room',
      slug: 'living-room',
      description: 'Sofas, armchairs, coffee tables, and TV units for your living space.'
    });

    const bedroom = await Category.create({
      name: 'Bedroom',
      slug: 'bedroom',
      description: 'Beds, wardrobes, bedside tables, and mattresses.'
    });

    const diningRoom = await Category.create({
      name: 'Dining Room',
      slug: 'dining-room',
      description: 'Dining tables, chairs, sideboards, and bar stools.'
    });

    const office = await Category.create({
      name: 'Office',
      slug: 'office',
      description: 'Desks, ergonomic chairs, bookshelves, and study lamps.'
    });

    // 3. Create Products
    console.log('Seeding Products...');
    // Living Room
    await Product.create({
      sku: 'SOFA-VEL-EMR-001',
      name: 'Scandinavian Velvet Sofa',
      slug: 'scandinavian-velvet-sofa',
      description: 'A luxurious three-seater velvet sofa in deep emerald green, features gold-tipped wooden legs and comfortable pocket-spring cushions.',
      price: 899.99,
      salePrice: 799.99,
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '85cm H x 220cm W x 95cm D',
      material: 'Solid Beech Wood Frame & Premium Velvet Fabric',
      color: 'Emerald Green',
      categoryId: livingRoom.id
    });

    await Product.create({
      sku: 'TAB-OAK-MIN-002',
      name: 'Minimalist Oak Coffee Table',
      slug: 'minimalist-oak-coffee-table',
      description: 'Constructed from solid white oak with a natural matte finish, this coffee table offers a spacious top and lower shelf storage.',
      price: 249.99,
      salePrice: null,
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '45cm H x 120cm W x 60cm D',
      material: 'Solid White Oak Wood',
      color: 'Natural Oak',
      categoryId: livingRoom.id
    });

    // Bedroom
    await Product.create({
      sku: 'BED-WAL-KNG-003',
      name: 'King Size Walnut Platform Bed',
      slug: 'king-size-walnut-platform-bed',
      description: 'Solid walnut bed frame with an upholstered headboard in light grey woven fabric. No box spring required.',
      price: 1199.99,
      salePrice: 1099.99,
      stock: 8,
      imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '110cm H x 210cm W x 220cm L',
      material: 'Solid American Walnut & Grey Woven Fabric',
      color: 'Walnut / Light Grey',
      categoryId: bedroom.id
    });

    await Product.create({
      sku: 'TAB-MID-NIG-004',
      name: '3-Drawer Bedside Table',
      slug: '3-drawer-bedside-table',
      description: 'Mid-century modern nightstand with three drawers. Gold hardware accents and tapered legs.',
      price: 179.99,
      salePrice: null,
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1532372320978-9b4d6a3a854c?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1532372320978-9b4d6a3a854c?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '60cm H x 50cm W x 40cm D',
      material: 'Walnut Veneered MDF & Solid Wood Legs',
      color: 'Walnut',
      categoryId: bedroom.id
    });

    // Dining
    await Product.create({
      sku: 'TAB-PIN-RST-005',
      name: 'Rustic Extendable Dining Table',
      slug: 'rustic-extendable-dining-table',
      description: 'Distressed solid pine dining table that seats 6 to 10 guests. Features an easy-to-use butterfly extension leaf.',
      price: 749.99,
      salePrice: 699.99,
      stock: 10,
      imageUrl: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '76cm H x 90cm W x 160-210cm L',
      material: 'Reclaimed Solid Pine Wood',
      color: 'Rustic Pine',
      categoryId: diningRoom.id
    });

    await Product.create({
      sku: 'CHR-MOD-PLA-006',
      name: 'Modern Dining Chair (Set of 2)',
      slug: 'modern-dining-chair-set-of-2',
      description: 'Molded plastic dining chairs with walnut-stained wood legs. Durable, easy to clean, and highly comfortable.',
      price: 129.99,
      salePrice: null,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '82cm H x 46cm W x 52cm D',
      material: 'Molded Polypropylene Seat & Solid Wood Legs',
      color: 'Matte White',
      categoryId: diningRoom.id
    });

    // Office
    await Product.create({
      sku: 'CHR-MSH-ERG-007',
      name: 'Ergonomic Mesh Task Chair',
      slug: 'ergonomic-mesh-task-chair',
      description: 'Features high-back lumbar support, adjustable 3D armrests, tilt-lock tension, and a breathable mesh back.',
      price: 349.99,
      salePrice: 299.99,
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '115-125cm H x 65cm W x 65cm D',
      material: 'High-density Mesh Back & Nylon Frame',
      color: 'Charcoal Black',
      categoryId: office.id
    });

    await Product.create({
      sku: 'DES-WAL-IRN-008',
      name: 'Industrial Walnut & Iron Desk',
      slug: 'industrial-walnut-iron-desk',
      description: 'A spacious writing desk made of thick solid walnut wood resting on a sturdy black wrought-iron frame.',
      price: 399.99,
      salePrice: null,
      stock: 18,
      imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80'
      ],
      dimensions: '75cm H x 140cm W x 70cm D',
      material: 'Solid Walnut Wood & Wrought Iron Legs',
      color: 'Walnut / Black Wrought Iron',
      categoryId: office.id
    });

    // 4. Create Vouchers
    console.log('Seeding Vouchers...');
    await Voucher.create({
      code: 'WELCOME10',
      discountType: 'percentage',
      discountValue: 10,
      minOrderValue: 100.00,
      maxDiscount: 50.00,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      usageLimit: 100
    });

    await Voucher.create({
      code: 'BIGDISCOUNT',
      discountType: 'fixed',
      discountValue: 100,
      minOrderValue: 500.00,
      expiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      usageLimit: 50
    });

    // 5. Create Banners
    console.log('Seeding Banners...');
    await Banner.create({
      title: 'Premium Comfort Living',
      imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      linkUrl: '/products?category=living-room',
      order: 1,
      isActive: true
    });

    await Banner.create({
      title: 'Modern Sleep Essentials',
      imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      linkUrl: '/products?category=bedroom',
      order: 2,
      isActive: true
    });

    // 6. Create Blogs
    console.log('Seeding Blogs...');
    await Blog.create({
      title: 'How to Choose the Perfect Sofa for Small Spaces',
      slug: 'how-to-choose-the-perfect-sofa-for-small-spaces',
      summary: 'Struggling to fit seating in a cozy living room? Here is our expert guide on choosing a space-saving sofa.',
      content: '<p>Choosing a sofa for a small living room can be challenging. You want comfort, but you also need to preserve open floor space. The secret lies in looking for slim armrests, elevated legs (which make the room feel larger), and choosing light colors that reflect sunlight...</p>',
      imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
      author: 'Design Team'
    });

    await Blog.create({
      title: '5 Mid-Century Modern Design Tips for Your Bedroom',
      slug: '5-mid-century-modern-design-tips-for-your-bedroom',
      summary: 'Bring the warmth and clean lines of mid-century styling into your bedroom with these five simple decorating ideas.',
      content: '<p>Mid-century modern design focuses on functionality, natural wood textures, and clean organic curves. To start styling your bedroom, choose a walnut platform bed, use tapered wooden bedside tables, and accessorize with muted earth tones combined with geometric patterns...</p>',
      imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
      author: 'Interior Architect'
    });

    // 7. Create Showrooms
    console.log('Seeding Showrooms...');
    await Showroom.create({
      name: 'Downtown Design Center',
      address: '123 Luxury Avenue, District 1, Ho Chi Minh City',
      phoneNumber: '028 1234 5678',
      email: 'hcmc@furniturestore.com',
      openingHours: '09:00 AM - 09:00 PM',
      latitude: 10.7769,
      longitude: 106.7009
    });

    await Showroom.create({
      name: 'Metropolitan Furniture Gallery',
      address: '456 Grand Boulevard, Cau Giay District, Hanoi',
      phoneNumber: '024 8765 4321',
      email: 'hanoi@furniturestore.com',
      openingHours: '09:00 AM - 09:00 PM',
      latitude: 21.0285,
      longitude: 105.8542
    });

    console.log('Data seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Check if run directly
if (process.argv[1] && process.argv[1].includes('seeder.js')) {
  seedData().then(() => process.exit(0));
}

export default seedData;
