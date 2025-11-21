import Lead from "../models/Lead.js";
import Seller from "../models/Seller.js";
import { routeLead } from "../services/leadRoutingService.js";
import { reserveCredit } from "../services/paymentService.js";
import { io } from "../ws/socket.js";

export const getStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: "NEW" });
    const sellers = await Seller.find().select("name email leadCredits subscription role isActive");
    res.json({ totalLeads, newLeads, sellers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const topUpCredits = async (req, res) => {
  try {
    const { sellerId } = req.params;
    const { amount } = req.body;
    const seller = await Seller.findById(sellerId);
    if (!seller) return res.status(404).json({ error: "Seller not found" });
    seller.leadCredits += Number(amount || 0);
    await seller.save();
    if (io) io.to(seller._id.toString()).emit("creditUpdate", { leadCredits: seller.leadCredits });
    res.json({ success: true, seller });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const forceReroute = async (req, res) => {
  try {
    const { leadId } = req.params;
    const lead = await Lead.findById(leadId);
    if (!lead) return res.status(404).json({ error: "Not found" });
    const sellers = await Seller.find();
    const targets = routeLead(lead, sellers);
    for (const s of targets) {
      try {
        await reserveCredit(s._id, lead.cost || 1);
        if (io) io.to(s._id.toString()).emit("newLead", { leadId: lead._id, summary: { clientName: lead.clientName } });
      } catch(e){}
    }
    res.json({ success: true, targets });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
