import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class CrazyEggAdapter implements AnalyticsAdapter {
  id = "crazy-egg";
  category = "analytics";
  enabled = process.env.ADAPTER_CRAZY_EGG_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Crazy Egg placeholder
  }
}
