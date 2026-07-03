import { Category, Product } from '../models/index.js';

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

export const createCategory = async ({ name, description }) => {
  const slug = generateSlug(name);
  const existingCategory = await Category.findOne({ where: { slug } });
  if (existingCategory) {
    throw new Error('Category name already exists');
  }
  return await Category.create({ name, slug, description });
};

export const getAllCategories = async () => {
  return await Category.findAll({
    include: [{ model: Product, as: 'products', attributes: ['id', 'name'] }]
  });
};

export const getCategoryById = async (id) => {
  const category = await Category.findByPk(id, {
    include: [{ model: Product, as: 'products' }]
  });
  if (!category) {
    throw new Error('Category not found');
  }
  return category;
};

export const updateCategory = async (id, { name, description }) => {
  const category = await Category.findByPk(id);
  if (!category) {
    throw new Error('Category not found');
  }

  const updates = { description };
  if (name) {
    updates.name = name;
    updates.slug = generateSlug(name);
  }

  return await category.update(updates);
};

export const deleteCategory = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    throw new Error('Category not found');
  }
  await category.destroy();
  return { message: 'Category deleted successfully' };
};
