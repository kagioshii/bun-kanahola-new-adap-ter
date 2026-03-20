import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class VWOAdapter implements AnalyticsAdapter {
  id = "vwo";
  category = "feature-flags";
  enabled = !!process.env.VWO_ACCOUNT_ID;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(`https://dev.visualwebsiteoptimizer.com/j.php?a=${process.env.VWO_ACCOUNT_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });

    if (!response.ok) {
      throw new Error(`[VWO] HTTP ${response.status}`);
    }
  }
}
