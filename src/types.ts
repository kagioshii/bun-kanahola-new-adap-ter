import { z } from "zod";

/**
 * Analytics Context Schema
 */
export const AnalyticsContextSchema = z.object({
  uid: z.string().optional(),
  sid: z.string(),
  ts: z.number(),
  url: z.string(),
  ref: z.string().optional(),
  ua: z.string(),
  vw: z.number().optional(),
  vh: z.number().optional(),
  ip: z.string().optional(),
  country: z.string().optional()
});

/**
 * Single Analytics Event Schema
 */
export const AnalyticsEventSchema = z.object({
  e: z.string(),
  p: z.record(z.string(), z.unknown()).optional(),
  ctx: AnalyticsContextSchema
});

/**
 * Batch of Events Schema
 */
export const BatchSchema = z.object({
  e: z.array(AnalyticsEventSchema)
});

// Infer types from schemas
export type AnalyticsEvent = z.infer<typeof AnalyticsEventSchema>;
export type AnalyticsContext = z.infer<typeof AnalyticsContextSchema>;
export type AnalyticsBatch = z.infer<typeof BatchSchema>;

/**
 * Base Interface for All Adapters
 */
export interface AnalyticsAdapter {
  id: string;
  category: string;
  enabled: boolean;
  track(event: AnalyticsEvent): Promise<void>;
  identify?(uid: string, traits?: Record<string, unknown>): Promise<void>;
}
