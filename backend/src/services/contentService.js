import { Banner, Blog, Showroom } from '../models/index.js';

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

// ==========================================
// BANNER SERVICES
// ==========================================
export const createBanner = async (data) => {
  return await Banner.create(data);
};

export const getAllBanners = async (onlyActive = false) => {
  const where = onlyActive ? { isActive: true } : {};
  return await Banner.findAll({ where, order: [['order', 'ASC']] });
};

export const updateBanner = async (id, data) => {
  const banner = await Banner.findByPk(id);
  if (!banner) throw new Error('Banner not found');
  return await banner.update(data);
};

export const deleteBanner = async (id) => {
  const banner = await Banner.findByPk(id);
  if (!banner) throw new Error('Banner not found');
  await banner.destroy();
  return { message: 'Banner deleted successfully' };
};

// ==========================================
// BLOG SERVICES
// ==========================================
export const createBlog = async (data) => {
  const slug = generateSlug(data.title);
  const existing = await Blog.findOne({ where: { slug } });
  if (existing) {
    throw new Error('Blog title slug already exists');
  }
  return await Blog.create({ ...data, slug });
};

export const getAllBlogs = async () => {
  return await Blog.findAll({ order: [['createdAt', 'DESC']] });
};

export const getBlogBySlug = async (slug) => {
  const blog = await Blog.findOne({ where: { slug } });
  if (!blog) throw new Error('Blog post not found');
  return blog;
};

export const getBlogById = async (id) => {
  const blog = await Blog.findByPk(id);
  if (!blog) throw new Error('Blog post not found');
  return blog;
};

export const updateBlog = async (id, data) => {
  const blog = await Blog.findByPk(id);
  if (!blog) throw new Error('Blog post not found');
  
  const updates = { ...data };
  if (data.title) {
    updates.slug = generateSlug(data.title);
  }
  return await blog.update(updates);
};

export const deleteBlog = async (id) => {
  const blog = await Blog.findByPk(id);
  if (!blog) throw new Error('Blog post not found');
  await blog.destroy();
  return { message: 'Blog post deleted successfully' };
};

// ==========================================
// SHOWROOM SERVICES
// ==========================================
export const createShowroom = async (data) => {
  return await Showroom.create(data);
};

export const getAllShowrooms = async () => {
  return await Showroom.findAll();
};

export const updateShowroom = async (id, data) => {
  const showroom = await Showroom.findByPk(id);
  if (!showroom) throw new Error('Showroom not found');
  return await showroom.update(data);
};

export const deleteShowroom = async (id) => {
  const showroom = await Showroom.findByPk(id);
  if (!showroom) throw new Error('Showroom not found');
  await showroom.destroy();
  return { message: 'Showroom deleted successfully' };
};

export const getLatestBlogs = async () => {
  return await Blog.findAll({ order: [['createdAt', 'DESC']], limit: 3 });
};
