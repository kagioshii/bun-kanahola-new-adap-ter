import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class HubSpotAdapter implements AnalyticsAdapter {
  id = "hubspot";
  category = "crm";
  enabled = !!process.env.HUBSPOT_ACCESS_TOKEN;

  async track(event: AnalyticsEvent): Promise<void> {
    // Note: HUBSPOT_API_KEY might be needed if not using Access Token exclusively
    const apiKey = process.env.HUBSPOT_API_KEY;
    const url = apiKey 
      ? `https://api.hubapi.com/events/v3/send?hapikey=${apiKey}`
      : `https://api.hubapi.com/events/v3/send`;

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (process.env.HUBSPOT_ACCESS_TOKEN) {
        headers['Authorization'] = `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        eventName: event.e,
        properties: event.p,
        email: (event.p as { email?: string })?.email,
        utk: event.ctx.sid
      })
    });

    if (!response.ok) {
      throw new Error(`[HubSpot] HTTP ${response.status}`);
    }
  }
}
