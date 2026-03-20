import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class ClickyAdapter implements AnalyticsAdapter {
  id = "clicky";
  category = "analytics";
  enabled = !!(process.env.CLICKY_SITE_ID && process.env.CLICKY_SITE_KEY);

  async track(event: AnalyticsEvent): Promise<void> {
    const url = new URL('https://api.clicky.com/api/stats/4');
    url.searchParams.append('site_id', process.env.CLICKY_SITE_ID as string);
    url.searchParams.append('site_key', process.env.CLICKY_SITE_KEY as string);
    url.searchParams.append('type', 'event');
    url.searchParams.append('event', event.e);

    const response = await fetch(url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event.p)
    });

    if (!response.ok) {
      throw new Error(`[Clicky] HTTP ${response.status}`);
    }
  }
}
