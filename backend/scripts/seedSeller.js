import mongoose from "mongoose";
import dotenv from "dotenv";
import Seller from "../models/Seller.js";
import bcrypt from "bcrypt";
dotenv.config();
const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const passwordHash = await bcrypt.hash('password', 10);
  const s = await Seller.create({ name: 'Test Seller', email: 'seller@example.com', passwordHash, leadCredits: 10, subscription: 'gold', category: 'Construction' });
  console.log('Seeded seller id:', s._id);
  process.exit(0);
};
run();