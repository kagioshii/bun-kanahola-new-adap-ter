import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class LookerAdapter implements AnalyticsAdapter {
  id = "looker";
  category = "bi";
  enabled = !!process.env.LOOKER_WEBHOOK_URL;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(process.env.LOOKER_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });

    if (!response.ok) {
      throw new Error(`[Looker] HTTP ${response.status}`);
    }
  }
}
