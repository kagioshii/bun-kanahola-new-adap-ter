import { z } from "zod";
import { AnalyticsEventSchema } from "./types";
import { getEnabledAdapters } from "./adapters";
import { handleEvents } from "./services/dispatcher";
// @ts-expect-error - bun-types might not be installed yet
import type { Server } from "bun";

const PORT = Number(process.env.PORT) || 8000;
const DEBUG = process.env.DEBUG === 'true';
const ALLOWED_ORIGINS = (process.env.FRONTEND_URL || 'http://localhost:5173').split(',');

// Simple in-memory rate limiter
const rateLimits = new Map<string, { count: number, resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 120; // 120 requests per minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimits.get(ip);

  if (!record || now > record.resetAt) {
    rateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count++;
  return true;
}

// Memory cleanup for rate limiter every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimits.entries()) {
    if (now > record.resetAt) {
      rateLimits.delete(ip);
    }
  }
}, 5 * 60 * 1000);

console.log(`[Production Relay v1.0.2] Active on port ${PORT}`);

// @ts-expect-error - Bun global might not be recognized by IDE until install
Bun.serve({
  port: PORT,
  async fetch(req: Request, server: Server) {
    const url = new URL(req.url);

    // --- CORS Handling ---
    const origin = req.headers.get('Origin') || '';
    const isAllowedOrigin = ALLOWED_ORIGINS.includes(origin) || origin.startsWith('http://localhost:');
    const corsOrigin = isAllowedOrigin ? origin : ALLOWED_ORIGINS[0];

    const corsHeaders = {
      'Access-Control-Allow-Origin': corsOrigin,
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Forwarded-For, X-User-Agent, X-Relay-Version',
      'Vary': 'Origin'
    };

    if (req.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // --- Health Check ---
    if (req.method === 'GET' && url.pathname === '/health') {
      const enabled = getEnabledAdapters();
      return new Response(JSON.stringify({
        status: 'ok',
        uptime: Math.floor(process.uptime()),
        memory: process.memoryUsage().rss,
        adapters: {
          total: 51,
          enabled_count: enabled.length,
          enabled_ids: enabled.map(a => a.id)
        }
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // --- Analytics Tracking (POST) ---
    // Handle both root path and legacy /api/v2/s
    if (req.method === 'POST' && (url.pathname === '/' || url.pathname === '/batch' || url.pathname === '/api/v2/s')) {
      try {
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
                   server.requestIP(req)?.address ||
                   '127.0.0.1';

        if (!checkRateLimit(ip)) {
          console.warn(`[Relay] Rate limit exceeded for ${ip}`);
          return new Response(JSON.stringify({ ok: false, error: 'Too Many Requests' }), {
            status: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }

        const contentType = req.headers.get('content-type') || '';
        const rawBody = await req.text();
        let payload: unknown;

        // --- Payload Decoding (Support Base64 Obfuscation) ---
        if (contentType.includes('text/plain') || !rawBody.startsWith('{')) {
          try {
            const decoded = Buffer.from(rawBody, 'base64').toString('utf-8');
            payload = JSON.parse(decoded);
          } catch {
            // If it failed to parse as Base64, maybe it's raw JSON after all
            payload = JSON.parse(rawBody);
          }
        } else {
          payload = JSON.parse(rawBody);
        }

        // --- Unified Batch/Single Handling ---
        let events: unknown[] = [];
        if (Array.isArray(payload)) {
          events = payload;
        } else if (payload && typeof payload === 'object' && 'e' in payload && Array.isArray((payload as { e: unknown[] }).e)) {
          // Legacy batched format: { e: [...] }
          events = (payload as { e: unknown[] }).e;
        } else {
          // Single event
          events = [payload];
        }

        const parseResult = z.array(AnalyticsEventSchema).safeParse(events);
        if (!parseResult.success) {
          if (DEBUG) console.error('[Relay] Validation Error:', parseResult.error.format());
          return new Response(JSON.stringify({ ok: false, error: 'Validation failed' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }

        const validatedEvents = parseResult.data;

        // --- Context Enrichment ---
        for (const event of validatedEvents) {
          event.ctx = {
            ...event.ctx,
            ip,
            ua: req.headers.get('x-user-agent') || req.headers.get('user-agent') || event.ctx.ua,
          };
        }

        // --- Dispatch ---
        // Fire and forget (it handles its own errors)
        handleEvents(validatedEvents).catch(err => {
          console.error('[Relay] Dispatcher fatal error:', err);
        });

        return new Response(JSON.stringify({ ok: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

      } catch (err) {
        if (DEBUG) console.error('[Relay] Error processing request:', err);
        return new Response(JSON.stringify({ ok: false, error: 'Processing error' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }
    }

    return new Response('Not Found', { status: 404, headers: corsHeaders });
  }
});
