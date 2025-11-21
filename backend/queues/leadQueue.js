import Queue from "bull";
const REDIS_URL = process.env.REDIS_URL || "redis://127.0.0.1:6379";
export const leadQueue = new Queue("lead-expiry", REDIS_URL);
