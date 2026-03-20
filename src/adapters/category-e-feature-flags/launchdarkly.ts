import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class LaunchDarklyAdapter implements AnalyticsAdapter {
  id = "launchdarkly";
  category = "feature-flags";
  enabled = !!process.env.LAUNCHDARKLY_SDK_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://events.launchdarkly.com/bulk', {
      method: 'POST',
      headers: {
        'Authorization': process.env.LAUNCHDARKLY_SDK_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([{
        kind: 'track',
        key: event.e,
        user: { key: event.ctx.uid },
        data: event.p,
        creationDate: event.ctx.ts
      }])
    });

    if (!response.ok) {
      throw new Error(`[LaunchDarkly] HTTP ${response.status}`);
    }
  }
}
