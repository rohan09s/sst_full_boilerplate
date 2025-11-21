import express from "express";
import { authenticate, requireAdmin } from "../middleware/auth.js";
import { getStats, topUpCredits, forceReroute } from "../controllers/adminController.js";
const router = express.Router();
router.use(authenticate, requireAdmin);
router.get("/stats", getStats);
router.post("/topup/:sellerId", topUpCredits);
router.post("/reroute/:leadId", forceReroute);
export default router;