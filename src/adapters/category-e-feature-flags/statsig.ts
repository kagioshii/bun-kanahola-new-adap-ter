import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class StatsigAdapter implements AnalyticsAdapter {
  id = "statsig";
  category = "feature-flags";
  enabled = !!process.env.STATSIG_SECRET_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://events.statsigapi.net/v1/log_event', {
      method: 'POST',
      headers: {
        'STATSIG-API-KEY': process.env.STATSIG_SECRET_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        events: [{
          eventName: event.e,
          user: { userID: event.ctx.uid },
          metadata: event.p,
          time: event.ctx.ts
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`[Statsig] HTTP ${response.status}`);
    }
  }
}
