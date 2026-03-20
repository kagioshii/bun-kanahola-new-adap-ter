import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PostHogAdapter implements AnalyticsAdapter {
  id = "posthog";
  category = "analytics";
  enabled = !!process.env.POSTHOG_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://app.posthog.com/capture/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.POSTHOG_API_KEY,
        event: event.e,
        properties: event.p,
        distinct_id: event.ctx.uid,
        timestamp: new Date(event.ctx.ts).toISOString()
      })
    });

    if (!response.ok) {
      throw new Error(`[PostHog] HTTP ${response.status}`);
    }
  }
}
