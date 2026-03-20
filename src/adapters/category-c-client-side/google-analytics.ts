import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class GoogleAnalyticsAdapter implements AnalyticsAdapter {
  id = "google-analytics";
  category = "analytics";
  enabled = !!(process.env.GA4_MEASUREMENT_ID && process.env.GA4_API_SECRET);

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${process.env.GA4_MEASUREMENT_ID}&api_secret=${process.env.GA4_API_SECRET}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: event.ctx.uid,
          events: [{
            name: event.e,
            params: event.p
          }]
        })
      }
    );

    if (!response.ok) {
      throw new Error(`[Google Analytics] HTTP ${response.status}`);
    }
  }
}
