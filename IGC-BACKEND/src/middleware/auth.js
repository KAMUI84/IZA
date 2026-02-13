// src/middleware/auth.js
import { verifyToken } from "../utils/token.js";
import { UserRepo } from "../repositories/user.repo.js";

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [type, token] = header.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({ message: "Missing or invalid Authorization header" });
    }

    const decoded = verifyToken(token);
    const user = await UserRepo.findById(decoded.sub);

    if (!user) return res.status(401).json({ message: "User not found" });
    if (user.status !== "ACTIVE") return res.status(403).json({ message: "Account is not active" });

    req.user = {
      id: user.id,
      role: user.role,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized", detail: "Invalid or expired token" });
  }
}
