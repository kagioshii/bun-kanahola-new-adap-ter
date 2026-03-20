import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class TableauAdapter implements AnalyticsAdapter {
  id = "tableau";
  category = "bi";
  enabled = process.env.ADAPTER_TABLEAU_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // Tableau placeholder
  }
}
