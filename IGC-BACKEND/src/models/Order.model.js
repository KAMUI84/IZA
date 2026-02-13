// src/models/Order.model.js
export function toOrder(row) {
  if (!row) return null;
  return {
    id: row.id,
    buyerUserId: row.buyer_user_id,
    orderStatus: row.order_status,
    deliveryAddress: row.delivery_address,
    subtotal: Number(row.subtotal),
    deliveryFeeTotal: Number(row.delivery_fee_total),
    totalAmount: Number(row.total_amount),
    currency: row.currency,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
