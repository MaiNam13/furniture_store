import * as productService from '../services/productService.js';

export const create = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;
    let imageUrl = req.body.imageUrl || null;

    // Handle file upload if present
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const product = await productService.createProduct({
      name,
      description,
      price,
      stock,
      imageUrl,
      categoryId
    });
    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const { categoryId, search, sort, limit, offset } = req.query;
    const result = await productService.getAllProducts({
      categoryId,
      search,
      sort,
      limit,
      offset
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getBySlug = async (req, res) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    res.status(200).json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = `/uploads/${req.file.filename}`;
    }
    const product = await productService.updateProduct(req.params.id, data);
    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const result = await productService.deleteProduct(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getFeatured = async (req, res) => {
  try {
    const products = await productService.getFeaturedProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getNew = async (req, res) => {
  try {
    const products = await productService.getNewProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBestSeller = async (req, res) => {
  try {
    const products = await productService.getBestSellerProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSale = async (req, res) => {
  try {
    const products = await productService.getSaleProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const search = async (req, res) => {
  try {
    const q = req.query.q || '';
    const products = await productService.searchProducts(q);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const suggestions = async (req, res) => {
  try {
    const q = req.query.q || '';
    const list = await productService.getSuggestions(q);
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
