import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class CrispAdapter implements AnalyticsAdapter {
  id = "crisp";
  category = "chat";
  enabled = process.env.ADAPTER_CRISP_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Crisp placeholder
  }
}
