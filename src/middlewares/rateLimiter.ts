
import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { redis } from '../config/redis';

// Shared Redis-backed rate limiter store
const redisStore = () =>
  new RedisStore({
    sendCommand: (...args: string[]) =>
      redis.call(args[0], ...args.slice(1)) as Promise<any>,
  });

// Global API rate limiter
export const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 1 minute',
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: redisStore(),
});

// Stricter rate limiter for authentication
export const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many auth attempts from this IP, please try again after 1 minute',
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: redisStore(),
});
