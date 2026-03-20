import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PlausibleAdapter implements AnalyticsAdapter {
  id = "plausible";
  category = "privacy";
  enabled = !!process.env.PLAUSIBLE_DOMAIN;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://plausible.io/api/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': event.ctx.ua,
        'X-Forwarded-For': (event.ctx as Record<string, unknown>).ip as string || ''
      },
      body: JSON.stringify({
        name: event.e,
        url: event.ctx.url,
        domain: process.env.PLAUSIBLE_DOMAIN || new URL(event.ctx.url).hostname,
        props: event.p
      })
    });

    if (!response.ok) {
        throw new Error(`[Plausible] HTTP ${response.status}`);
    }
  }
}
