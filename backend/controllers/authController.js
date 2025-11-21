import Seller from "../models/Seller.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_me";

export const registerSeller = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const exists = await Seller.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email exists" });

    const passwordHash = await bcrypt.hash(password, 10);
    const seller = await Seller.create({ name, email, passwordHash, leadCredits: 5 });
    res.json({ success: true, sellerId: seller._id });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const seller = await Seller.findOne({ email });
    if (!seller) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, seller.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ sub: seller._id, role: seller.role }, JWT_SECRET, { expiresIn: "12h" });
    res.json({ token, seller: { id: seller._id, name: seller.name, role: seller.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
