import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class SimpleLoggerAdapter implements AnalyticsAdapter {
  id = "simple-logger";
  category = "privacy";
  enabled = process.env.PROD_VERBOSE_LOGGING === "true";

  async track(event: AnalyticsEvent): Promise<void> {
    console.log(`[Adapter: ${this.id}] Event: ${event.e}`, JSON.stringify(event.p));
  }
}
