import { Product, Category, Review, User } from '../models/index.js';
import { Op } from 'sequelize';

const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const createProduct = async ({ name, description, price, stock, imageUrl, categoryId }) => {
  const slug = generateSlug(name);
  const existingProduct = await Product.findOne({ where: { slug } });
  if (existingProduct) {
    throw new Error('Product name already exists');
  }
  return await Product.create({ name, slug, description, price, stock, imageUrl, categoryId });
};

export const getAllProducts = async ({ categoryId, search, sort, limit = 100, offset = 0 }) => {
  const where = {};
  
  if (categoryId) {
    where.categoryId = categoryId;
  }
  
  if (search) {
    where.name = { [Op.like]: `%${search}%` };
  }

  let order = [['createdAt', 'DESC']];
  if (sort === 'price_asc') {
    order = [['price', 'ASC']];
  } else if (sort === 'price_desc') {
    order = [['price', 'DESC']];
  } else if (sort === 'name_asc') {
    order = [['name', 'ASC']];
  } else if (sort === 'name_desc') {
    order = [['name', 'DESC']];
  }

  return await Product.findAndCountAll({
    where,
    order,
    limit: parseInt(limit),
    offset: parseInt(offset),
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const getProductById = async (id) => {
  const product = await Product.findByPk(id, {
    include: [
      { model: Category, as: 'category', attributes: ['id', 'name'] },
      {
        model: Review,
        as: 'reviews',
        include: [{ model: User, as: 'user', attributes: ['id', 'name'] }]
      }
    ]
  });
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const getProductBySlug = async (slug) => {
  const product = await Product.findOne({
    where: { slug },
    include: [
      { model: Category, as: 'category', attributes: ['id', 'name'] },
      {
        model: Review,
        as: 'reviews',
        include: [{ model: User, as: 'user', attributes: ['id', 'name'] }]
      }
    ]
  });
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const updateProduct = async (id, data) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw new Error('Product not found');
  }

  const updates = { ...data };
  if (data.name) {
    updates.slug = generateSlug(data.name);
  }

  return await product.update(updates);
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw new Error('Product not found');
  }
  await product.destroy();
  return { message: 'Product deleted successfully' };
};

export const getFeaturedProducts = async () => {
  return await Product.findAll({
    limit: 4,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const getNewProducts = async () => {
  return await Product.findAll({
    order: [['createdAt', 'DESC']],
    limit: 4,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const getBestSellerProducts = async () => {
  return await Product.findAll({
    order: [['id', 'DESC']],
    limit: 4,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const getSaleProducts = async () => {
  const products = await Product.findAll({
    where: { salePrice: { [Op.ne]: null } },
    limit: 4,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
  if (products.length > 0) return products;
  return await Product.findAll({
    limit: 4,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const searchProducts = async (query) => {
  return await Product.findAll({
    where: {
      [Op.or]: [
        { name: { [Op.like]: `%${query}%` } },
        { description: { [Op.like]: `%${query}%` } }
      ]
    },
    limit: 10,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
  });
};

export const getSuggestions = async (query) => {
  const products = await Product.findAll({
    where: { name: { [Op.like]: `%${query}%` } },
    limit: 5,
    attributes: ['name']
  });
  return products.map(p => p.name);
};
