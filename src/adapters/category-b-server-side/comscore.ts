import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class ComscoreAdapter implements AnalyticsAdapter {
  id = "comscore";
  category = "analytics";
  enabled = !!(process.env.COMSCORE_CLIENT_ID && process.env.COMSCORE_SITE);

  async track(event: AnalyticsEvent): Promise<void> {
    const params = new URLSearchParams({
      c1: '2',
      c2: process.env.COMSCORE_CLIENT_ID || '',
      name: event.e,
      ns_site: process.env.COMSCORE_SITE || ''
    });
    
    const response = await fetch('https://sb.scorecardresearch.com/p', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });

    if (!response.ok) {
      throw new Error(`[Comscore] HTTP ${response.status}`);
    }
  }
}
