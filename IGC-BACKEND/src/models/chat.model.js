// src/models/Chat.model.js
export function toConversation(row) {
  if (!row) return null;
  return {
    id: row.id,
    buyerUserId: row.buyer_user_id,
    sellerUserId: row.seller_user_id,
    productId: row.product_id,
    sellerOrderId: row.seller_order_id,
    status: row.status,
    lastMessageAt: row.last_message_at,
    createdAt: row.created_at,
  };
}

export function toMessage(row) {
  if (!row) return null;
  return {
    id: row.id,
    conversationId: row.conversation_id,
    senderUserId: row.sender_user_id,
    messageType: row.message_type,
    body: row.body,
    mediaUrl: row.media_url,
    isRead: Boolean(row.is_read),
    readAt: row.read_at,
    createdAt: row.created_at,
  };
}
