import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class LuckyOrangeAdapter implements AnalyticsAdapter {
  id = "lucky-orange";
  category = "analytics";
  enabled = process.env.ADAPTER_LUCKY_ORANGE_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Lucky Orange placeholder
  }
}
