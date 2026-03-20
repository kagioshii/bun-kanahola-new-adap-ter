import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class IntercomAdapter implements AnalyticsAdapter {
  id = "intercom";
  category = "analytics";
  enabled = !!process.env.INTERCOM_ACCESS_TOKEN;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://api.intercom.io/events', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.INTERCOM_ACCESS_TOKEN}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event_name: event.e,
        created_at: Math.floor(event.ctx.ts / 1000),
        user_id: event.ctx.uid,
        metadata: event.p
      })
    });

    if (!response.ok) {
      throw new Error(`[Intercom] HTTP ${response.status}`);
    }
  }
}
