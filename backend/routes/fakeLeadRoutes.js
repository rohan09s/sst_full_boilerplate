// import express from "express";
// import leads from "../data/fake_leads.json" assert { type: "json" };

// const router = express.Router();

// router.get("/", (req, res) => {
//   res.json(leads.leads);
// });

// router.get("/:id", (req, res) => {
//   const lead = leads.leads.find(l => l.id == req.params.id);
//   if (!lead) return res.status(404).json({ error: "Lead not found" });
//   res.json(lead);
// });

// export default router;




// const express = require("express");
// const router = express.Router();
// const fs = require("fs");
// const path = require("path");

// // GET /api/leads/fake
// router.get("/", (req, res) => {
//   const file = path.join(__dirname, "../data/fake_leads.json");
//   const json = JSON.parse(fs.readFileSync(file, "utf8"));
//   res.json(json);
// });

// module.exports = router;



import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// GET /api/leads/fake
router.get("/", (req, res) => {
  const file = path.join(__dirname, "../data/fake_leads.json");
  const leads = JSON.parse(fs.readFileSync(file, "utf8"));
  res.json(leads);
});

export default router;