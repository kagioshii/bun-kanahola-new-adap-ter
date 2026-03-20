import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class SentryAdapter implements AnalyticsAdapter {
  id = "sentry";
  category = "infrastructure";
  enabled = !!process.env.SENTRY_DSN;

  async track(event: AnalyticsEvent): Promise<void> {
    if (event.e !== 'error') return;

    // Extrapolate key from DSN or use direct env
    const response = await fetch(`https://sentry.io/api/${process.env.SENTRY_PROJECT_ID}/store/`, {
      method: 'POST',
      headers: {
        'X-Sentry-Auth': `Sentry sentry_version=7, sentry_key=${process.env.SENTRY_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: (event.p as { msg?: string })?.msg || event.e,
        extra: event.p,
        user: { id: event.ctx.uid }
      })
    });

    if (!response.ok) {
      throw new Error(`[Sentry] HTTP ${response.status}`);
    }
  }
}
