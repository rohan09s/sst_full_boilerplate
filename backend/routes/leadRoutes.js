import express from "express";
import { createLead, getLeadsForSeller, getLeadById } from "../controllers/leadController.js";
const router = express.Router();
router.post("/", createLead);
router.get("/", getLeadsForSeller);
router.get(":id", getLeadById);
export default router;
