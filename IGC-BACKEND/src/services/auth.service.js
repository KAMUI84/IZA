// src/services/auth.service.js
import bcrypt from "bcrypt";
import { UserRepo } from "../repositories/user.repo.js";
import { signToken } from "../utils/token.js";

function sanitizeUser(u) {
  return {
    id: u.id,
    fullName: u.fullName,
    email: u.email,
    phone: u.phone,
    role: u.role,
    status: u.status,
    phoneVerified: u.phoneVerified,
    emailVerified: u.emailVerified,
    createdAt: u.createdAt,
  };
}

export const AuthService = {
  async register({ fullName, email, phone, password, role = "BUYER" }) {
    if (!fullName || (!email && !phone) || !password) {
      return { ok: false, status: 400, message: "fullName, password and (email or phone) are required" };
    }

    if (email) {
      const existingEmail = await UserRepo.findByEmail(email);
      if (existingEmail) return { ok: false, status: 409, message: "Email already in use" };
    }
    if (phone) {
      const existingPhone = await UserRepo.findByPhone(phone);
      if (existingPhone) return { ok: false, status: 409, message: "Phone already in use" };
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = await UserRepo.create({ fullName, email, phone, passwordHash, role });

    const user = await UserRepo.findById(userId);
    const token = signToken({ sub: user.id, role: user.role });

    return { ok: true, status: 201, data: { token, user: sanitizeUser(user) } };
  },

  async login({ email, phone, password }) {
    if ((!email && !phone) || !password) {
      return { ok: false, status: 400, message: "password and (email or phone) are required" };
    }

    const user = email ? await UserRepo.findByEmail(email) : await UserRepo.findByPhone(phone);

    if (!user) return { ok: false, status: 401, message: "Invalid credentials" };
    if (user.status !== "ACTIVE") return { ok: false, status: 403, message: "Account is not active" };

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return { ok: false, status: 401, message: "Invalid credentials" };

    const token = signToken({ sub: user.id, role: user.role });
    return { ok: true, status: 200, data: { token, user: sanitizeUser(user) } };
  },
};
