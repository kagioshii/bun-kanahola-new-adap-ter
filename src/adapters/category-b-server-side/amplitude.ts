import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class AmplitudeAdapter implements AnalyticsAdapter {
  id = "amplitude";
  category = "analytics";
  enabled = !!process.env.AMPLITUDE_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://api2.amplitude.com/2/httpapi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.AMPLITUDE_API_KEY,
        events: [{
          user_id: event.ctx.uid,
          event_type: event.e,
          event_properties: event.p,
          user_agent: event.ctx.ua,
          ip: event.ctx.ip,
          time: event.ctx.ts
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`[Amplitude] HTTP ${response.status}`);
    }
  }
}
