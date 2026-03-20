import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class NewRelicAdapter implements AnalyticsAdapter {
  id = "newrelic";
  category = "infrastructure";
  enabled = !!(process.env.NEW_RELIC_LICENSE_KEY && process.env.NEW_RELIC_ACCOUNT_ID);

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(`https://insights-collector.newrelic.com/v1/accounts/${process.env.NEW_RELIC_ACCOUNT_ID}/events`, {
      method: 'POST',
      headers: {
        'Api-Key': process.env.NEW_RELIC_INSERT_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        eventType: 'AnalyticsEvent',
        eventName: event.e,
        ...event.p,
        ...event.ctx
      })
    });

    if (!response.ok) {
      throw new Error(`[New Relic] HTTP ${response.status}`);
    }
  }
}
