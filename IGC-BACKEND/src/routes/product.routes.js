// src/routes/product.routes.js

import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";

const router = Router();

// Seller routes FIRST
router.get("/seller/mine", requireAuth, requireRole("SELLER", "ADMIN"), ProductController.myProducts);
router.post("/", requireAuth, requireRole("SELLER", "ADMIN"), ProductController.create);
router.put("/:id", requireAuth, requireRole("SELLER", "ADMIN"), ProductController.update);
router.delete("/:id", requireAuth, requireRole("SELLER", "ADMIN"), ProductController.remove);

// Buyer routes AFTER
router.get("/", ProductController.list);
router.get("/:id", ProductController.getById);

export default router;

