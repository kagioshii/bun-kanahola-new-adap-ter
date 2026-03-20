import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class LogRocketAdapter implements AnalyticsAdapter {
  id = "logrocket";
  category = "infrastructure";
  enabled = process.env.ADAPTER_LOGROCKET_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // LogRocket placeholder
  }
}
