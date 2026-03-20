import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class KissmetricsAdapter implements AnalyticsAdapter {
  id = "kissmetrics";
  category = "analytics";
  enabled = !!process.env.KISSMETRICS_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const query = new URLSearchParams({
      '_k': process.env.KISSMETRICS_API_KEY || '',
      '_p': event.ctx.uid,
      '_n': event.e,
      ...Object.fromEntries(
        Object.entries(event.p || {}).map(([k, v]) => [k, String(v)])
      )
    });

    const response = await fetch(`https://trk.kissmetrics.io/e?${query.toString()}`, {
      method: 'GET'
    });

    if (!response.ok) {
        throw new Error(`[Kissmetrics] HTTP ${response.status}`);
    }
  }
}
