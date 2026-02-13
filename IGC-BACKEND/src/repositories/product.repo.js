// src/repositories/product.repo.js
import { pool } from "../config/db.js";
import { toProduct } from "../models/Product.model.js";
import { firstRow } from "../utils/dbHelper.js";

export const ProductRepo = {
  async create({
    sellerUserId,
    categoryId,
    title,
    description,
    price,
    currency = "RWF",
    stock = 0,
  }) {
    const [res] = await pool.execute(
      `INSERT INTO products
       (seller_user_id, category_id, title, description, price, currency, stock, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [sellerUserId, categoryId, title, description ?? null, price, currency, stock]
    );
    return res.insertId;
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT * FROM products WHERE id = ?`, [id]);
    return toProduct(firstRow(rows));
  },

  async list({ categoryId, q, sellerUserId, limit = 30, offset = 0 }) {
    const where = [];
    const params = [];

    if (categoryId) {
      where.push("category_id = ?");
      params.push(categoryId);
    }
    if (sellerUserId) {
      where.push("seller_user_id = ?");
      params.push(sellerUserId);
    }
    if (q) {
      where.push("(title LIKE ? OR description LIKE ?)");
      params.push(`%${q}%`, `%${q}%`);
    }

    const whereSql = where.length ? `WHERE is_active = 1 AND ${where.join(" AND ")}` : "WHERE is_active = 1";

    const [rows] = await pool.execute(
      `SELECT * FROM products ${whereSql}
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );

    return rows.map(toProduct);
  },

  async update(id, sellerUserId, patch) {
    // only allow seller to update own product
    const allowed = {
      title: patch.title,
      description: patch.description,
      price: patch.price,
      currency: patch.currency,
      stock: patch.stock,
      is_active: patch.isActive,
      category_id: patch.categoryId,
    };

    const fields = [];
    const params = [];
    for (const [k, v] of Object.entries(allowed)) {
      if (v !== undefined) {
        fields.push(`${k} = ?`);
        params.push(v);
      }
    }
    if (fields.length === 0) return false;

    params.push(id, sellerUserId);

    const [res] = await pool.execute(
      `UPDATE products SET ${fields.join(", ")} WHERE id = ? AND seller_user_id = ?`,
      params
    );
    return res.affectedRows > 0;
  },

  async decrementStockTx(conn, productId, qty) {
    // Prevent oversell: only decrement if enough stock
    const [res] = await conn.execute(
      `UPDATE products
       SET stock = stock - ?
       WHERE id = ? AND stock >= ?`,
      [qty, productId, qty]
    );
    return res.affectedRows > 0;
  },
};
