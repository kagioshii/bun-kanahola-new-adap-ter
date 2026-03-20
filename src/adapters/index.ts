import { type AnalyticsAdapter } from "../types";

// Category A: Privacy
import { FathomAdapter } from "./category-a-privacy/fathom";
import { PlausibleAdapter } from "./category-a-privacy/plausible";
import { SimpleAnalyticsAdapter } from "./category-a-privacy/simple-analytics";
import { UsermavenAdapter } from "./category-a-privacy/usermaven";

// Category B: Server-side
import { AmplitudeAdapter } from "./category-b-server-side/amplitude";
import { ClickyAdapter } from "./category-b-server-side/clicky";
import { ComscoreAdapter } from "./category-b-server-side/comscore";
import { HeapAdapter } from "./category-b-server-side/heap";
import { HubSpotAdapter } from "./category-b-server-side/hubspot";
import { KissmetricsAdapter } from "./category-b-server-side/kissmetrics";
import { MixpanelAdapter } from "./category-b-server-side/mixpanel";
import { PostHogAdapter } from "./category-b-server-side/posthog";
import { SegmentAdapter } from "./category-b-server-side/segment";

// Category C: Client-side
import { AdobeAnalyticsAdapter } from "./category-c-client-side/adobe-analytics";
import { ChartbeatAdapter } from "./category-c-client-side/chartbeat";
import { ClarityAdapter } from "./category-c-client-side/clarity";
import { ContentsquareAdapter } from "./category-c-client-side/contentsquare";
import { CrazyEggAdapter } from "./category-c-client-side/crazy-egg";
import { CrispAdapter } from "./category-c-client-side/crisp";
import { DriftAdapter } from "./category-c-client-side/drift";
import { FacebookAdapter } from "./category-c-client-side/facebook";
import { FreshchatAdapter } from "./category-c-client-side/freshchat";
import { FullStoryAdapter } from "./category-c-client-side/fullstory";
import { GoogleAnalyticsAdapter } from "./category-c-client-side/google-analytics";
import { HotjarAdapter } from "./category-c-client-side/hotjar";
import { IntercomAdapter } from "./category-c-client-side/intercom";
import { LuckyOrangeAdapter } from "./category-c-client-side/lucky-orange";
import { MouseflowAdapter } from "./category-c-client-side/mouseflow";
import { PinterestAdapter } from "./category-c-client-side/pinterest";
import { PlerdyAdapter } from "./category-c-client-side/plerdy";
import { SmartlookAdapter } from "./category-c-client-side/smartlook";
import { YandexAdapter } from "./category-c-client-side/yandex";

// Category D: Infrastructure
import { BetterStackAdapter } from "./category-d-infrastructure/betterstack";
import { DatadogAdapter } from "./category-d-infrastructure/datadog";
import { LogRocketAdapter } from "./category-d-infrastructure/logrocket";
import { MidaAdapter } from "./category-d-infrastructure/mida";
import { NewRelicAdapter } from "./category-d-infrastructure/newrelic";
import { PageSpeedAdapter } from "./category-d-infrastructure/pagespeed";
import { SentryAdapter } from "./category-d-infrastructure/sentry";

// Category E: Feature Flags
import { FlagsmithAdapter } from "./category-e-feature-flags/flagsmith";
import { GrowthBookAdapter } from "./category-e-feature-flags/growthbook";
import { LaunchDarklyAdapter } from "./category-e-feature-flags/launchdarkly";
import { OptimizelyAdapter } from "./category-e-feature-flags/optimizely";
import { StatsigAdapter } from "./category-e-feature-flags/statsig";
import { VWOAdapter } from "./category-e-feature-flags/vwo";

// Category F: BI
import { DatabricksAdapter } from "./category-f-bi/databricks";
import { DomoAdapter } from "./category-f-bi/domo";
import { LookerAdapter } from "./category-f-bi/looker";
import { PowerBIAdapter } from "./category-f-bi/powerbi";
import { QlikAdapter } from "./category-f-bi/qlik";
import { TableauAdapter } from "./category-f-bi/tableau";

/**
 * Registry of all available adapters.
 * We use classes so we can instantiate only what's enabled.
 */
const ALL_ADAPTER_CLASSES = [
  FathomAdapter, PlausibleAdapter, SimpleAnalyticsAdapter, UsermavenAdapter,
  AmplitudeAdapter, ClickyAdapter, ComscoreAdapter, HeapAdapter, HubSpotAdapter, KissmetricsAdapter, MixpanelAdapter, PostHogAdapter, SegmentAdapter,
  AdobeAnalyticsAdapter, ChartbeatAdapter, ClarityAdapter, ContentsquareAdapter, CrazyEggAdapter, CrispAdapter, DriftAdapter, FacebookAdapter, FreshchatAdapter, FullStoryAdapter, GoogleAnalyticsAdapter, HotjarAdapter, IntercomAdapter, LuckyOrangeAdapter, MouseflowAdapter, PinterestAdapter, PlerdyAdapter, SmartlookAdapter, YandexAdapter,
  BetterStackAdapter, DatadogAdapter, LogRocketAdapter, MidaAdapter, NewRelicAdapter, PageSpeedAdapter, SentryAdapter,
  FlagsmithAdapter, GrowthBookAdapter, LaunchDarklyAdapter, OptimizelyAdapter, StatsigAdapter, VWOAdapter,
  DatabricksAdapter, DomoAdapter, LookerAdapter, PowerBIAdapter, QlikAdapter, TableauAdapter
];

export function getEnabledAdapters(): AnalyticsAdapter[] {
  return ALL_ADAPTER_CLASSES
    .map(Klass => new Klass())
    .filter(adapter => adapter.enabled);
}
