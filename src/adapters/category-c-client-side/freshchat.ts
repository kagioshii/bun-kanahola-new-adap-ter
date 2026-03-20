import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class FreshchatAdapter implements AnalyticsAdapter {
  id = "freshchat";
  category = "analytics";
  enabled = process.env.ADAPTER_FRESHCHAT_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Freshchat placeholder
  }
}
