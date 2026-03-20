import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class DomoAdapter implements AnalyticsAdapter {
  id = "domo";
  category = "bi";
  enabled = process.env.ADAPTER_DOMO_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Domo placeholder
  }
}
