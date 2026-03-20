import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PageSpeedAdapter implements AnalyticsAdapter {
  id = "pagespeed";
  category = "infrastructure";
  enabled = process.env.ADAPTER_PAGESPEED_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // PageSpeed placeholder
  }
}
