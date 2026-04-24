import express from "express";
import { createLead, getLeads, deleteLead } from "../controller/leadController.js";

const router = express.Router();

// Public route - anyone can submit leads
router.post("/leads", createLead);

// Routes - no auth required
router.get("/leads", getLeads);
router.delete("/leads/:id", deleteLead);

export default router;