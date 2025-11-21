import { leadQueue } from "../queues/leadQueue.js";
import Lead from "../models/Lead.js";
import { refundCredit } from "../services/paymentService.js";
import { io } from "../ws/socket.js";

// This file can be run with `npm run worker`
// It will listen for expiry jobs and process them.

leadQueue.process(async (job) => {
  const { leadId, sellerId, reservationIndex } = job.data;
  try {
    const lead = await Lead.findById(leadId);
    if (!lead) return;
    const reservation = lead.reservations[reservationIndex];
    if (!reservation) return;
    if (reservation.status === "PENDING") {
      reservation.status = "EXPIRED";
      await refundCredit(sellerId, reservation.cost || 1);
      await lead.save();
      if (io) io.to(sellerId.toString()).emit("leadExpired", { leadId });
      // Optionally, trigger reroute logic here
    }
  } catch (err) { console.error(err); }
});
