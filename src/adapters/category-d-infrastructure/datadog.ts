import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class DatadogAdapter implements AnalyticsAdapter {
  id = "datadog";
  category = "infrastructure";
  enabled = !!process.env.DATADOG_API_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://http-intake.logs.datadoghq.com/v1/input', {
      method: 'POST',
      headers: {
        'DD-API-KEY': process.env.DATADOG_API_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ddsource: 'browser-analytics',
        service: 'main-app',
        message: event.e,
        event_type: event.e,
        properties: event.p,
        context: event.ctx
      })
    });

    if (!response.ok) {
      throw new Error(`[Datadog] HTTP ${response.status}`);
    }
  }
}
