import { Server } from "socket.io";
import jwt from "jsonwebtoken";
export let io = null;
const JWT_SECRET = process.env.JWT_SECRET || "change_me";
const initSocket = (server) => {
  io = new Server(server, { cors: { origin: process.env.FRONTEND_URL || "*" } });
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      socket.user = payload;
      return next();
    } catch (err) { return next(new Error("Invalid token")); }
  });
  io.on("connection", (socket) => {
    const sellerId = socket.user?.sub;
    if (sellerId) socket.join(sellerId.toString());
    console.log("Socket connected:", socket.id, "sellerId:", sellerId);
    socket.on("ackLead", (data) => console.log("ackLead", data));
    socket.on("disconnect", () => console.log("Socket disconnected", socket.id));
  });
};
export default initSocket;
