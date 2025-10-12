import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import errorHandlerCls from "../utils/errorHandlerCls.js";

export const limiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 15 minutes
  max: 5,
  message: "Too many requests, slow down, Sir.",
  statusCode: 429,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: ipKeyGenerator,
  handler: (req, res) => {
    console.warn("Limit reached ya wahsh.");
    throw new errorHandlerCls("Sorry, but we have to close");
  },
  skip: (req, res) => false,
});
