import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class FullStoryAdapter implements AnalyticsAdapter {
  id = "fullstory";
  category = "analytics";
  enabled = process.env.ADAPTER_FULLSTORY_ENABLED === 'true';

  async track(event: AnalyticsEvent): Promise<void> {
    // FullStory placeholder
  }
}
