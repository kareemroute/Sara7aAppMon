import { rateLimit } from "express-rate-limit";

export function limiter() {
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15min
    limit: 100,
    message: {
      statusCode: 429,
      message: "Too many requests, please try again later.",
    },
  });

  return limiter;
}
