import { type AnalyticsAdapter, type AnalyticsEvent } from "../../types";

export class YandexAdapter implements AnalyticsAdapter {
  id = "yandex";
  category = "analytics";
  enabled = !!process.env.YANDEX_COUNTER_ID;

  async track(event: AnalyticsEvent): Promise<void> {
    const url = new URL('https://mc.yandex.ru/watch/' + process.env.YANDEX_COUNTER_ID);
    url.searchParams.append('page-url', event.ctx?.url || '');
    url.searchParams.append('browser-info', `ua:${event.ctx?.ua || ''}`);

    const response = await fetch(url.toString(), {
      method: 'GET'
    });

    if (!response.ok) {
        throw new Error(`[Yandex] HTTP ${response.status}`);
    }
  }
}
