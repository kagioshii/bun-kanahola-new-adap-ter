import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class BetterStackAdapter implements AnalyticsAdapter {
  id = "betterstack";
  category = "infrastructure";
  enabled = !!process.env.BETTERSTACK_SOURCE_TOKEN;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://in.logs.betterstack.com', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.BETTERSTACK_SOURCE_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: event.e,
        dt: new Date(event.ctx.ts).toISOString(),
        ...event.p,
        context: event.ctx
      })
    });

    if (!response.ok) {
      throw new Error(`[Better Stack] HTTP ${response.status}`);
    }
  }
}
