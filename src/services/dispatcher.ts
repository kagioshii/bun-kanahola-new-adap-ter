import { type AnalyticsEvent } from "../types";
import { getEnabledAdapters } from "../adapters";

/**
 * Dispatch an array of events to all configured and enabled adapters.
 */
export async function handleEvents(events: AnalyticsEvent[]): Promise<void> {
  const adapters = await getEnabledAdapters();
  
  if (adapters.length === 0) {
    console.warn("[Dispatcher] No enabled adapters found.");
    return;
  }

  // Process all events in the batch
  const promises = events.flatMap(event => 
    adapters.map(async adapter => {
      try {
        await adapter.track(event);
      } catch (err) {
        console.error(`[Dispatcher] Adapter ${adapter.id} failed for event ${event.e}:`, err);
      }
    })
  );

  // We use allSettled to ensure we don't block the relay response 
  // and we don't crash on one provider's failure.
  await Promise.allSettled(promises);
}
