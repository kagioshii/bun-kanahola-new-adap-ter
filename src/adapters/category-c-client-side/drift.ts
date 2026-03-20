import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class DriftAdapter implements AnalyticsAdapter {
  id = "drift";
  category = "analytics";
  enabled = process.env.ADAPTER_DRIFT_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Drift placeholder
  }
}
