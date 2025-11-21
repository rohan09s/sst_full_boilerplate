import Lead from "../models/Lead.js";
import Seller from "../models/Seller.js";
import { calculateRanking } from "../services/leadRankingService.js";
import { routeLead } from "../services/leadRoutingService.js";
import { reserveCredit } from "../services/paymentService.js";
import { io } from "../ws/socket.js";

/*
POST /api/leads
GET  /api/leads?sellerId=
GET  /api/leads/:id
*/

export const createLead = async (req, res) => {
  try {
    const body = req.body;
    const lead = await Lead.create(body);

    lead.rankingScore = calculateRanking(lead);
    await lead.save();

    const sellers = await Seller.find();
    const routed = routeLead(lead, sellers);

    for (const s of routed) {
      try {
        await reserveCredit(s._id, 1);
        lead.reservations.push({ seller: s._id, reservedAt: new Date(), cost: 1 });
        await lead.save();
        if (io) io.to(s._id.toString()).emit("newLead", { leadId: lead._id, summary: { clientName: lead.clientName, budget: lead.budget } });
      } catch (err) {
        // skip seller
      }
    }

    res.json({ success: true, leadId: lead._id });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

export const getLeadsForSeller = async (req, res) => {
  try {
    const sellerId = req.query.sellerId;
    if (!sellerId) return res.status(400).json({ error: "sellerId required" });
    const leads = await Lead.find({ $or: [ { "reservations.seller": sellerId }, { assignedTo: sellerId } ] }).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: "Not found" });
    res.json(lead);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
