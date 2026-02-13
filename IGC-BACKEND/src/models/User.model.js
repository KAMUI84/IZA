// src/models/User.model.js
export const USER_ROLES = ["BUYER", "SELLER", "DELIVERY", "ADMIN"];

export function toUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    passwordHash: row.password_hash, // keep for auth only
    role: row.role,
    status: row.status,
    phoneVerified: Boolean(row.phone_verified),
    emailVerified: Boolean(row.email_verified),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
