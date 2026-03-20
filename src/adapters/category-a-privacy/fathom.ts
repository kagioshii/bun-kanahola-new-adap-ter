import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class FathomAdapter implements AnalyticsAdapter {
  id = "fathom";
  category = "privacy";
  enabled = !!(process.env.FATHOM_SITE_ID && process.env.FATHOM_API_KEY);

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://api.usefathom.com/v1/event', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.FATHOM_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        site_id: process.env.FATHOM_SITE_ID,
        name: event.e,
        url: event.ctx.url,
        timestamp: new Date(event.ctx.ts).toISOString()
      })
    });

    if (!response.ok) {
      throw new Error(`[Fathom] HTTP ${response.status}`);
    }
  }
}
