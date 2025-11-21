import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
  status: { type: String, enum: ["PENDING","ACCEPTED","REJECTED","EXPIRED"], default: "PENDING" },
  cost: { type: Number, default: 1 },
  reservedAt: Date
});

const leadSchema = new mongoose.Schema({
  clientName: String,
  phone: String,
  category: String,
  location: String,
  budget: Number,
  rankingScore: Number,
  status: { type: String, enum: ["NEW","LOCKED","CLOSED"], default: "NEW" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
  reservations: [reservationSchema]
}, { timestamps: true });

export default mongoose.model("Lead", leadSchema);
