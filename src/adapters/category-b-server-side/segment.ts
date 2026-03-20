import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class SegmentAdapter implements AnalyticsAdapter {
  id = "segment";
  category = "analytics";
  enabled = !!process.env.SEGMENT_WRITE_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const auth = btoa(`${process.env.SEGMENT_WRITE_KEY}:`);

    const response = await fetch('https://api.segment.io/v1/track', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userId: event.ctx.uid,
        event: event.e,
        properties: event.p,
        context: {
          userAgent: event.ctx.ua,
          ip: (event.ctx as any).ip,
          page: { url: event.ctx.url }
        },
        timestamp: new Date(event.ctx.ts).toISOString()
      })
    });

    if (!response.ok) {
      throw new Error(`[Segment] HTTP ${response.status}`);
    }
  }
}
