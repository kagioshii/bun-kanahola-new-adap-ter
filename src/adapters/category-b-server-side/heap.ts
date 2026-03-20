import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class HeapAdapter implements AnalyticsAdapter {
  id = "heap";
  category = "analytics";
  enabled = !!process.env.HEAP_APP_ID;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://heapanalytics.com/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app_id: process.env.HEAP_APP_ID,
        identity: event.ctx.uid,
        event: event.e,
        properties: event.p
      })
    });

    if (!response.ok) {
      throw new Error(`[Heap] HTTP ${response.status}`);
    }
  }
}
