import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class DatabricksAdapter implements AnalyticsAdapter {
  id = "databricks";
  category = "bi";
  enabled = !!process.env.DATABRICKS_WEBHOOK_URL;

  async track(event: AnalyticsEvent): Promise<void> {
    const response = await fetch(process.env.DATABRICKS_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });

    if (!response.ok) {
      throw new Error(`[Databricks] HTTP ${response.status}`);
    }
  }
}
