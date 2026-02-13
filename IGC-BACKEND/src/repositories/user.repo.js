// src/repositories/user.repo.js
import { pool } from "../config/db.js";
import { firstRow } from "../utils/dbHelper.js";
import { toUser } from "../models/User.model.js";

export const UserRepo = {
  async create({ fullName, email, phone, passwordHash, role = "BUYER" }) {
    const [res] = await pool.execute(
      `INSERT INTO users (full_name, email, phone, password_hash, role, status)
       VALUES (?, ?, ?, ?, ?, 'ACTIVE')`,
      [fullName, email ?? null, phone ?? null, passwordHash, role]
    );
    return res.insertId;
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT * FROM users WHERE id = ?`, [id]);
    return toUser(firstRow(rows));
  },

  async findByEmail(email) {
    const [rows] = await pool.execute(`SELECT * FROM users WHERE email = ?`, [email]);
    return toUser(firstRow(rows));
  },

  async findByPhone(phone) {
    const [rows] = await pool.execute(`SELECT * FROM users WHERE phone = ?`, [phone]);
    return toUser(firstRow(rows));
  },

  async setStatus(id, status) {
    const [res] = await pool.execute(`UPDATE users SET status = ? WHERE id = ?`, [status, id]);
    return res.affectedRows > 0;
  },
};
