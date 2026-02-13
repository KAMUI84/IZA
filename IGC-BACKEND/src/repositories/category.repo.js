// src/repositories/category.repo.js
import { pool } from "../config/db.js";
import { firstRow } from "../utils/dbHelper.js";

export const CategoryRepo = {
  async create({ name, slug }) {
    const [res] = await pool.execute(
      `INSERT INTO categories (name, slug) VALUES (?, ?)`,
      [name, slug]
    );
    return res.insertId;
  },

  async list() {
    const [rows] = await pool.execute(`SELECT * FROM categories ORDER BY name ASC`);
    return rows;
  },

  async findBySlug(slug) {
    const [rows] = await pool.execute(`SELECT * FROM categories WHERE slug = ?`, [slug]);
    return firstRow(rows);
  },
};
