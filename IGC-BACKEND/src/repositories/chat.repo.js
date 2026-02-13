// src/repositories/chat.repo.js
import { pool } from "../config/db.js";
import { firstRow } from "../utils/dbHelpers.js";
import { toConversation, toMessage } from "../models/chat.model.js";

export const ChatRepo = {
  async findOrCreateConversation({ buyerUserId, sellerUserId, productId = null, sellerOrderId = null }) {
    // Try to find existing
    const [rows] = await pool.execute(
      `SELECT * FROM conversations
       WHERE buyer_user_id = ? AND seller_user_id = ?
         AND ((product_id IS NULL AND ? IS NULL) OR product_id = ?)
         AND ((seller_order_id IS NULL AND ? IS NULL) OR seller_order_id = ?)
       LIMIT 1`,
      [buyerUserId, sellerUserId, productId, productId, sellerOrderId, sellerOrderId]
    );

    const existing = firstRow(rows);
    if (existing) return toConversation(existing);

    const [res] = await pool.execute(
      `INSERT INTO conversations (buyer_user_id, seller_user_id, product_id, seller_order_id)
       VALUES (?, ?, ?, ?)`,
      [buyerUserId, sellerUserId, productId, sellerOrderId]
    );

    const [createdRows] = await pool.execute(`SELECT * FROM conversations WHERE id = ?`, [res.insertId]);
    return toConversation(firstRow(createdRows));
  },

  async listConversationsForUser(userId, role /* 'BUYER'|'SELLER' */) {
    const col = role === "SELLER" ? "seller_user_id" : "buyer_user_id";
    const [rows] = await pool.execute(
      `SELECT * FROM conversations
       WHERE ${col} = ?
       ORDER BY COALESCE(last_message_at, created_at) DESC`,
      [userId]
    );
    return rows.map(toConversation);
  },

  async listMessages(conversationId, limit = 50, offset = 0) {
    const [rows] = await pool.execute(
      `SELECT * FROM messages
       WHERE conversation_id = ?
       ORDER BY created_at ASC
       LIMIT ? OFFSET ?`,
      [conversationId, Number(limit), Number(offset)]
    );
    return rows.map(toMessage);
  },

  async sendMessage({ conversationId, senderUserId, body, messageType = "TEXT", mediaUrl = null }) {
    const [res] = await pool.execute(
      `INSERT INTO messages (conversation_id, sender_user_id, message_type, body, media_url)
       VALUES (?, ?, ?, ?, ?)`,
      [conversationId, senderUserId, messageType, body ?? null, mediaUrl]
    );

    await pool.execute(
      `UPDATE conversations SET last_message_at = NOW() WHERE id = ?`,
      [conversationId]
    );

    const [rows] = await pool.execute(`SELECT * FROM messages WHERE id = ?`, [res.insertId]);
    return toMessage(firstRow(rows));
  },
};
