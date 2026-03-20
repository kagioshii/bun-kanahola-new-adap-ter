import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class MouseflowAdapter implements AnalyticsAdapter {
  id = "mouseflow";
  category = "analytics";
  enabled = process.env.ADAPTER_MOUSEFLOW_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Mouseflow placeholder
  }
}
