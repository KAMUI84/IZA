// src/repositories/payout.repo.js
import { pool } from "../config/db.js";

export const PayoutRepo = {
  async createTx(conn, {
    sellerOrderId,
    sellerUserId,
    grossAmount,
    platformFee,
    netAmount,
  }) {
    const [res] = await conn.execute(
      `INSERT INTO payouts (seller_order_id, seller_user_id, status, gross_amount, platform_fee, net_amount)
       VALUES (?, ?, 'PENDING', ?, ?, ?)`,
      [sellerOrderId, sellerUserId, grossAmount, platformFee, netAmount]
    );
    return res.insertId;
  },

  async markReleased(sellerOrderId) {
    const [res] = await pool.execute(
      `UPDATE payouts SET status = 'RELEASED', released_at = NOW() WHERE seller_order_id = ?`,
      [sellerOrderId]
    );
    return res.affectedRows > 0;
  },
};
