import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class OptimizelyAdapter implements AnalyticsAdapter {
  id = "optimizely";
  category = "feature-flags";
  enabled = !!process.env.OPTIMIZELY_ACCOUNT_ID;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(`https://logx.optimizely.com/v1/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        account_id: process.env.OPTIMIZELY_ACCOUNT_ID,
        visitors: [{
          visitor_id: event.ctx.uid,
          snapshots: [{
            decisions: [],
            events: [{
              entity_id: event.e,
              key: event.e,
              timestamp: event.ctx.ts
            }]
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`[Optimizely] HTTP ${response.status}`);
    }
  }
}
