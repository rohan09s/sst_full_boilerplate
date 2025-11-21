import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["seller","admin"], default: "seller" },
  category: String,
  location: String,
  subscription: { type: String, default: "free" },
  leadCredits: { type: Number, default: 0 },
  radiusKm: { type: Number, default: 50 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Seller", sellerSchema);
