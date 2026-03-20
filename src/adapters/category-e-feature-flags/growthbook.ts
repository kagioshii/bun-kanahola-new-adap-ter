import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class GrowthBookAdapter implements AnalyticsAdapter {
  id = "growthbook";
  category = "feature-flags";
  enabled = !!process.env.GROWTHBOOK_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    if (event.e !== 'experiment_viewed') return;

    const host = process.env.GROWTHBOOK_API_HOST || 'https://api.growthbook.io';
    const response = await fetch(`${host}/api/v1/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: event.ctx.uid,
        experimentId: event.p?.experimentId as string | undefined,
        variationId: event.p?.variationId as string | undefined,
        timestamp: event.ctx.ts
      })
    });

    if (!response.ok) {
      throw new Error(`[GrowthBook] HTTP ${response.status}`);
    }
  }
}
