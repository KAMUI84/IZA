// src/app.js
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";


export const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Welcome to IGC API....."));
app.use("/api/products", productRoutes);

app.use("/api/auth", authRoutes);

// basic error fallback
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});
