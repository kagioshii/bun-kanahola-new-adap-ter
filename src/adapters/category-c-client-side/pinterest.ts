import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PinterestAdapter implements AnalyticsAdapter {
  id = "pinterest";
  category = "marketing";
  enabled = !!(process.env.PINTEREST_AD_ACCOUNT_ID && process.env.PINTEREST_ACCESS_TOKEN);

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(`https://api.pinterest.com/v5/ad_accounts/${process.env.PINTEREST_AD_ACCOUNT_ID}/events`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PINTEREST_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        data: [{
          event_name: event.e,
          event_time: Math.floor(event.ctx.ts / 1000),
          action_source: 'app_website',
          user_data: { client_ip_address: event.ctx.ip },
          custom_data: event.p
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`[Pinterest] HTTP ${response.status}`);
    }
  }
}
