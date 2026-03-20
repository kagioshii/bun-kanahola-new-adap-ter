import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class PlerdyAdapter implements AnalyticsAdapter {
  id = "plerdy";
  category = "analytics";
  enabled = process.env.ADAPTER_PLERDY_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Plerdy placeholder
  }
}
