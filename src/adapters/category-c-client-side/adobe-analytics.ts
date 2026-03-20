import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class AdobeAnalyticsAdapter implements AnalyticsAdapter {
  id = "adobe-analytics";
  category = "analytics";
  enabled = process.env.ADAPTER_ADOBE_ANALYTICS_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Adobe Analytics placeholder - currently inactive in original backend
  }
}
