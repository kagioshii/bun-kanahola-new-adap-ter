import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class ContentsquareAdapter implements AnalyticsAdapter {
  id = "contentsquare";
  category = "analytics";
  enabled = process.env.ADAPTER_CONTENTSQUARE_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Contentsquare placeholder
  }
}
