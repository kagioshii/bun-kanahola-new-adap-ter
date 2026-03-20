import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class HotjarAdapter implements AnalyticsAdapter {
  id = "hotjar";
  category = "analytics";
  enabled = process.env.ADAPTER_HOTJAR_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Hotjar placeholder
  }
}
