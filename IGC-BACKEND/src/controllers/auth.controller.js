import express from "express";
import { AuthService } from "../services/auth.service.js";

export const AuthController = {
  async register(req, res) {
    const { fullName, email, phone, password, role } = req.body;
    const result = await AuthService.register({ fullName, email, phone, password, role });
    return res.status(result.status).json(result.ok ? result.data : { message: result.message });
  },

  async login(req, res) {
    const { email, phone, password } = req.body;
    const result = await AuthService.login({ email, phone, password });
    return res.status(result.status).json(result.ok ? result.data : { message: result.message });
  },

  async me(req, res) {
    return res.status(200).json({ user: req.user });
  },
};
