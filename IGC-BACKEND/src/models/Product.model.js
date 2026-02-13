// src/models/Product.model.js
export function toProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    sellerUserId: row.seller_user_id,
    categoryId: row.category_id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    currency: row.currency,
    stock: row.stock,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
