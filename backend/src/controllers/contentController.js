import * as contentService from '../services/contentService.js';
import { Product, Category, Showroom } from '../models/index.js';

// ==========================================
// BANNER CONTROLLERS
// ==========================================
export const createBanner = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = `/uploads/${req.file.filename}`;
    }
    const banner = await contentService.createBanner(data);
    res.status(201).json({ message: 'Banner created successfully', banner });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getBanners = async (req, res) => {
  try {
    const onlyActive = req.query.onlyActive === 'true';
    const banners = await contentService.getAllBanners(onlyActive);
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBanner = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = `/uploads/${req.file.filename}`;
    }
    const banner = await contentService.updateBanner(req.params.id, data);
    res.status(200).json({ message: 'Banner updated successfully', banner });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteBanner = async (req, res) => {
  try {
    const result = await contentService.deleteBanner(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ==========================================
// BLOG CONTROLLERS
// ==========================================
export const createBlog = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = `/uploads/${req.file.filename}`;
    }
    const blog = await contentService.createBlog(data);
    res.status(201).json({ message: 'Blog post created successfully', blog });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getBlogs = async (req, res) => {
  try {
    const blogs = await contentService.getAllBlogs();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await contentService.getBlogBySlug(req.params.slug);
    res.status(200).json(blog);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const blog = await contentService.getBlogById(req.params.id);
    res.status(200).json(blog);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = `/uploads/${req.file.filename}`;
    }
    const blog = await contentService.updateBlog(req.params.id, data);
    res.status(200).json({ message: 'Blog post updated successfully', blog });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const result = await contentService.deleteBlog(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ==========================================
// SHOWROOM CONTROLLERS
// ==========================================
export const createShowroom = async (req, res) => {
  try {
    const showroom = await contentService.createShowroom(req.body);
    res.status(201).json({ message: 'Showroom created successfully', showroom });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getShowrooms = async (req, res) => {
  try {
    const showrooms = await contentService.getAllShowrooms();
    res.status(200).json(showrooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateShowroom = async (req, res) => {
  try {
    const showroom = await contentService.updateShowroom(req.params.id, req.body);
    res.status(200).json({ message: 'Showroom updated successfully', showroom });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteShowroom = async (req, res) => {
  try {
    const result = await contentService.deleteShowroom(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLatestBlogs = async (req, res) => {
  try {
    const blogs = await contentService.getLatestBlogs();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHomeStatistics = async (req, res) => {
  try {
    const productsCount = await Product.count();
    const categoriesCount = await Category.count();
    const showroomsCount = await Showroom.count();
    res.status(200).json({
      products: productsCount,
      categories: categoriesCount,
      showrooms: showroomsCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
