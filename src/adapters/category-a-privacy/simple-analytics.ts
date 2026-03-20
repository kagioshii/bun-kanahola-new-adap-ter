import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class SimpleAnalyticsAdapter implements AnalyticsAdapter {
  id = "simple-analytics";
  category = "privacy";
  enabled = !!process.env.SIMPLE_ANALYTICS_HOSTNAME;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://queue.simpleanalyticscdn.com/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'event',
        hostname: process.env.SIMPLE_ANALYTICS_HOSTNAME || new URL(event.ctx.url).hostname,
        event: event.e,
        ua: event.ctx.ua,
        unique: true
      })
    });

    if (!response.ok) {
      throw new Error(`[Simple Analytics] HTTP ${response.status}`);
    }
  }
}
