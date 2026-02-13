export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    console.log("ROLE CHECK:", req.user); // TEMP DEBUG

    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden", detail: "Insufficient Role" });
    }
    next();
  };
}
