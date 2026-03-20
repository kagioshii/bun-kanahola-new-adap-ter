import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class ClarityAdapter implements AnalyticsAdapter {
  id = "clarity";
  category = "analytics";
  enabled = !!process.env.CLARITY_PROJECT_ID;

  async track(event: AnalyticsEvent): Promise<void> {
    // Clarity is primarily client-side; only proxying pageview events
    if (event.e !== 'pv') return;

    const response = await fetch(`https://c.bing.com/c.gif?id=${process.env.CLARITY_PROJECT_ID}`, {
      method: 'GET',
      headers: { 'User-Agent': event.ctx?.ua || '' }
    });

    if (!response.ok) {
        throw new Error(`[Clarity] HTTP ${response.status}`);
    }
  }
}
