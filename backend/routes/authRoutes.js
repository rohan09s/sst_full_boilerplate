import express from "express";
import { registerSeller, login } from "../controllers/authController.js";
const router = express.Router();
router.post("/register", registerSeller);
router.post("/login", login);
export default router;