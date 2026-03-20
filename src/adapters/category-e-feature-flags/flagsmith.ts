import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class FlagsmithAdapter implements AnalyticsAdapter {
  id = "flagsmith";
  category = "feature-flags";
  enabled = !!process.env.FLAGSMITH_ENV_KEY;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch('https://edge.api.flagsmith.com/api/v1/identities/', {
      method: 'POST',
      headers: {
        'X-Environment-Key': process.env.FLAGSMITH_ENV_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        identifier: event.ctx.uid,
        traits: event.p
      })
    });

    if (!response.ok) {
      throw new Error(`[Flagsmith] HTTP ${response.status}`);
    }
  }
}
