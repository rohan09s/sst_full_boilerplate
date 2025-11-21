import Seller from "../models/Seller.js";
export const reserveCredit = async (sellerId, cost = 1) => {
  const seller = await Seller.findById(sellerId);
  if (!seller) throw new Error("Seller not found");
  if (seller.leadCredits < cost) throw new Error("Insufficient credits");
  seller.leadCredits -= cost;
  await seller.save();
  return true;
};
export const refundCredit = async (sellerId, cost = 1) => {
  const seller = await Seller.findById(sellerId);
  if (!seller) throw new Error("Seller not found");
  seller.leadCredits += cost;
  await seller.save();
  return true;
};
