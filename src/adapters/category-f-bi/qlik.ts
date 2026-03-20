import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class QlikAdapter implements AnalyticsAdapter {
  id = "qlik";
  category = "bi";
  enabled = process.env.ADAPTER_QLIK_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Qlik placeholder
  }
}
