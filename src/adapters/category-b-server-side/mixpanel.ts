import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class MixpanelAdapter implements AnalyticsAdapter {
  id = "mixpanel";
  category = "analytics";
  enabled = !!process.env.MIXPANEL_TOKEN;

  async track(event: AnalyticsEvent): Promise<void> {
    const payload = {
      event: event.e,
      properties: {
        token: process.env.MIXPANEL_TOKEN,
        distinct_id: event.ctx.uid,
        time: event.ctx.ts,
        $browser: event.ctx.ua,
        $current_url: event.ctx.url,
        ...event.p
      }
    };

    const response = await fetch('https://api.mixpanel.com/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([payload])
    });

    if (!response.ok) {
      throw new Error(`[Mixpanel] HTTP ${response.status}`);
    }
  }
}
