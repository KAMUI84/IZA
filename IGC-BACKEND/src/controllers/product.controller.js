// src/controllers/product.controller.js
import { ProductRepo } from "../repositories/product.repo.js";
import { CategoryRepo } from "../repositories/category.repo.js";

export const ProductController = {
  // Buyer: list products
  async list(req, res) {
    const { categoryId, q, sellerUserId, limit, offset } = req.query;

    const products = await ProductRepo.list({
      categoryId: categoryId ? Number(categoryId) : undefined,
      q: q || undefined,
      sellerUserId: sellerUserId ? Number(sellerUserId) : undefined,
      limit: limit ? Number(limit) : 30,
      offset: offset ? Number(offset) : 0,
    });

    return res.json({ items: products });
  },

  // Buyer: product details
  async getById(req, res) {
    const id = Number(req.params.id);
    const product = await ProductRepo.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.json({ product });
  },

  // Seller: create product
  async create(req, res) {
    const sellerUserId = req.user.id;
    const { categoryId, title, description, price, currency, stock } = req.body;

    if (!categoryId || !title || price === undefined) {
      return res.status(400).json({ message: "categoryId, title, price are required" });
    }

    // optional: verify category exists
    const cat = await CategoryRepo.findBySlug(req.body.categorySlug || "");
    // If you want strictly by ID instead, skip this check or implement CategoryRepo.findById

    const productId = await ProductRepo.create({
      sellerUserId,
      categoryId: Number(categoryId),
      title: String(title).trim(),
      description: description ?? null,
      price: Number(price),
      currency: currency || "RWF",
      stock: stock !== undefined ? Number(stock) : 0,
    });

    const product = await ProductRepo.findById(productId);
    return res.status(201).json({ product });
  },

  // Seller: list my products
  async myProducts(req, res) {
    const sellerUserId = req.user.id;
    const { limit, offset, q } = req.query;

    const items = await ProductRepo.list({
      sellerUserId,
      q: q || undefined,
      limit: limit ? Number(limit) : 50,
      offset: offset ? Number(offset) : 0,
    });

    return res.json({ items });
  },

  // Seller: update product
  async update(req, res) {
    const sellerUserId = req.user.id;
    const id = Number(req.params.id);

    const ok = await ProductRepo.update(id, sellerUserId, req.body);
    if (!ok) return res.status(404).json({ message: "Product not found or not yours" });

    const product = await ProductRepo.findById(id);
    return res.json({ product });
  },

  // Seller: "delete" product (soft disable)
  async remove(req, res) {
    const sellerUserId = req.user.id;
    const id = Number(req.params.id);

    const ok = await ProductRepo.update(id, sellerUserId, { isActive: 0 });
    if (!ok) return res.status(404).json({ message: "Product not found or not yours" });

    return res.json({ ok: true });
  },
};
