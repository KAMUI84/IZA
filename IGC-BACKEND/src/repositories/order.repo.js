// src/repositories/order.repo.js
import { pool } from "../config/db.js";
import { toOrder } from "../models/Order.model.js";
import { toSellerOrder } from "../models/sellerorder.model.js";
import { firstRow } from "../utils/dbHelpers.js";

export const OrderRepo = {
  async createCheckoutTx({
    buyerUserId,
    deliveryAddress,
    currency = "RWF",
    totals, // { subtotal, deliveryFeeTotal, totalAmount }
  }) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [res] = await conn.execute(
        `INSERT INTO orders
         (buyer_user_id, order_status, delivery_address, subtotal, delivery_fee_total, total_amount, currency)
         VALUES (?, 'PENDING_PAYMENT', ?, ?, ?, ?, ?)`,
        [
          buyerUserId,
          deliveryAddress ?? null,
          totals.subtotal,
          totals.deliveryFeeTotal,
          totals.totalAmount,
          currency,
        ]
      );

      await conn.commit();
      return res.insertId;
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  },

  async createSellerOrderTx(conn, {
    orderId,
    sellerUserId,
    status = "PENDING_PAYMENT",
    deliveryMethod,
    deliveryAddress,
    subtotal,
    deliveryFee,
    totalAmount,
    currency = "RWF",
  }) {
    const [res] = await conn.execute(
      `INSERT INTO seller_orders
       (order_id, seller_user_id, status, delivery_method, delivery_address, subtotal, delivery_fee, total_amount, currency)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        sellerUserId,
        status,
        deliveryMethod,
        deliveryAddress ?? null,
        subtotal,
        deliveryFee,
        totalAmount,
        currency,
      ]
    );
    return res.insertId;
  },

  async addSellerOrderItemTx(conn, {
    sellerOrderId,
    productId,
    titleSnapshot,
    priceSnapshot,
    quantity,
  }) {
    const [res] = await conn.execute(
      `INSERT INTO seller_order_items
       (seller_order_id, product_id, title_snapshot, price_snapshot, quantity)
       VALUES (?, ?, ?, ?, ?)`,
      [sellerOrderId, productId, titleSnapshot, priceSnapshot, quantity]
    );
    return res.insertId;
  },

  async findOrderById(orderId) {
    const [rows] = await pool.execute(`SELECT * FROM orders WHERE id = ?`, [orderId]);
    return toOrder(firstRow(rows));
  },

  async listBuyerOrders(buyerUserId, limit = 30, offset = 0) {
    const [rows] = await pool.execute(
      `SELECT * FROM orders
       WHERE buyer_user_id = ?
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [buyerUserId, Number(limit), Number(offset)]
    );
    return rows.map(toOrder);
  },

  async listSellerShipments(sellerUserId, limit = 30, offset = 0) {
    const [rows] = await pool.execute(
      `SELECT * FROM seller_orders
       WHERE seller_user_id = ?
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [sellerUserId, Number(limit), Number(offset)]
    );
    return rows.map(toSellerOrder);
  },

  async setSellerOrderStatus(sellerOrderId, sellerUserId, status) {
    const [res] = await pool.execute(
      `UPDATE seller_orders SET status = ? WHERE id = ? AND seller_user_id = ?`,
      [status, sellerOrderId, sellerUserId]
    );
    return res.affectedRows > 0;
  },
};
