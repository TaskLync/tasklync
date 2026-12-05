// lib/server/rate-limit.ts
// Server-only — never import in 'use client' files

import { Ratelimit } from '@upstash/ratelimit'
import { Redis }     from '@upstash/redis'

const redis = new Redis({
  url:   process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

/**
 * Analytics endpoint: permissive
 * 300 events per session per minute
 */
export const analyticsRateLimit = new Ratelimit({
  redis,
  limiter:   Ratelimit.slidingWindow(300, '1 m'),
  analytics: false,
  prefix:    'tl_rl_analytics',
})

/**
 * Form submissions (support, enquiries, careers): per IP + form slug
 * 5 submissions per hour. The key is `${ip}:${slug}`.
 */
export const formsRateLimit = new Ratelimit({
  redis,
  limiter:   Ratelimit.slidingWindow(5, '1 h'),
  analytics: true,
  prefix:    'tl_rl_forms',
})