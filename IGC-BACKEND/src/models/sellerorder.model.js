// src/models/SellerOrder.model.js
export function toSellerOrder(row) {
  if (!row) return null;
  return {
    id: row.id,
    orderId: row.order_id,
    sellerUserId: row.seller_user_id,
    status: row.status,
    deliveryMethod: row.delivery_method,
    deliveryAddress: row.delivery_address,
    subtotal: Number(row.subtotal),
    deliveryFee: Number(row.delivery_fee),
    totalAmount: Number(row.total_amount),
    currency: row.currency,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
