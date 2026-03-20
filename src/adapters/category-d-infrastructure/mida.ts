import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class MidaAdapter implements AnalyticsAdapter {
  id = "mida";
  category = "infrastructure";
  enabled = process.env.ADAPTER_MIDA_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Mida placeholder
  }
}
