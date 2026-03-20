import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class UsermavenAdapter implements AnalyticsAdapter {
  id = "usermaven";
  category = "privacy";
  enabled = !!process.env.USERMAVEN_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://events.usermaven.com/api/v1/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.USERMAVEN_API_KEY,
        event_type: event.e,
        url: event.ctx.url,
        user: { id: event.ctx.uid },
        screen_size: `${event.ctx.vw}x${event.ctx.vh}`,
        user_agent: event.ctx.ua
      })
    });

    if (!response.ok) {
      throw new Error(`[Usermaven] HTTP ${response.status}`);
    }
  }
}
