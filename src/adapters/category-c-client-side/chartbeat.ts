import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class ChartbeatAdapter implements AnalyticsAdapter {
  id = "chartbeat";
  category = "analytics";
  enabled = !!process.env.CHARTBEAT_DOMAIN;

  async track(event: AnalyticsEvent): Promise<void> {
    const url = new URL('https://ping.chartbeat.net/ping');
    url.searchParams.append('h', process.env.CHARTBEAT_DOMAIN || '');
    url.searchParams.append('u', event.ctx.uid);
    url.searchParams.append('p', event.ctx.url);
    url.searchParams.append('t', event.e);

    const response = await fetch(url.toString());
    if (!response.ok) {
        throw new Error(`[Chartbeat] HTTP ${response.status}`);
    }
  }
}
