// src/repositories/payment.repo.js
import { pool } from "../config/db.js";
import { firstRow } from "../utils/dbHelpers.js";

export const PaymentRepo = {
  async createForOrder({ orderId, method = "MOMO", status = "HELD", amount, currency = "RWF", providerRef = null }) {
    const [res] = await pool.execute(
      `INSERT INTO payments (order_id, method, status, amount, currency, provider_ref, paid_at)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [orderId, method, status, amount, currency, providerRef]
    );
    return res.insertId;
  },

  async findByOrderId(orderId) {
    const [rows] = await pool.execute(`SELECT * FROM payments WHERE order_id = ?`, [orderId]);
    return firstRow(rows);
  },

  async setStatus(orderId, status) {
    const [res] = await pool.execute(`UPDATE payments SET status = ? WHERE order_id = ?`, [status, orderId]);
    return res.affectedRows > 0;
  },
};
