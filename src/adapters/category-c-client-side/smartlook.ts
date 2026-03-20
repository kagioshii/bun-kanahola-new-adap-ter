import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class SmartlookAdapter implements AnalyticsAdapter {
  id = "smartlook";
  category = "analytics";
  enabled = process.env.ADAPTER_SMARTLOOK_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Smartlook placeholder
  }
}
