import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PowerBIAdapter implements AnalyticsAdapter {
  id = "powerbi";
  category = "bi";
  enabled = !!process.env.POWERBI_PUSH_URL;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(process.env.POWERBI_PUSH_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([{
        eventName: event.e,
        userId: event.ctx.uid,
        timestamp: new Date(event.ctx.ts).toISOString(),
        ...event.p
      }])
    });

    if (!response.ok) {
      throw new Error(`[Power BI] HTTP ${response.status}`);
    }
  }
}
