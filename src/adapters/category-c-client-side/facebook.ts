import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class FacebookAdapter implements AnalyticsAdapter {
  id = "facebook";
  category = "marketing";
  enabled = !!(process.env.FB_PIXEL_ID && process.env.FB_ACCESS_TOKEN);

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(`https://graph.facebook.com/v18.0/${process.env.FB_PIXEL_ID}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: [{
          event_name: event.e,
          event_time: Math.floor(event.ctx.ts / 1000),
          action_source: 'website',
          user_data: {
            client_ip_address: (event.ctx as any).ip,
            client_user_agent: event.ctx.ua
          },
          custom_data: event.p
        }],
        access_token: process.env.FB_ACCESS_TOKEN
      })
    });

    if (!response.ok) {
      throw new Error(`[Facebook] HTTP ${response.status}`);
    }
  }
}
