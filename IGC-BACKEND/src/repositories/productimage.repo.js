// src/repositories/productImages.repo.js
import { pool } from "../config/db.js";

export const ProductImageRepo = {
  async add({ productId, imageUrl, isPrimary = 0 }) {
    const [res] = await pool.execute(
      `INSERT INTO product_images (product_id, image_url, is_primary) VALUES (?, ?, ?)`,
      [productId, imageUrl, isPrimary ? 1 : 0]
    );
    return res.insertId;
  },

  async listByProduct(productId) {
    const [rows] = await pool.execute(
      `SELECT * FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, id ASC`,
      [productId]
    );
    return rows;
  },
};
