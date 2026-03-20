# Analytics Relay Server (Production)

A high-performance, production-ready analytics relay server built with **Bun** and **TypeScript**, optimized for deployment on **Koyeb**.

## Features

- **🚀 Bun Runtime**: Ultra-fast execution and low memory footprint.
- **🛡️ Direct API Integration**: Ported 51 analytics adapters (Privacy, Server-side, Client-side proxy, Infra, Flags, BI).
- **🏗️ Robust Dispatcher**: Asynchronous event dispatching with `Promise.allSettled` to ensure one slow adapter doesn't block others.
- **✅ Zod Validation**: Strict schema validation for all incoming events.
- **🐳 Docker Optimized**: Multi-stage build tailored for Koyeb's environment.
- **🩺 Health Checks**: Built-in `/health` endpoint for monitoring.

## 51 Supported Adapters

The relay supports 51 integrations across 6 categories:
- **Category A (Privacy)**: Fathom, Plausible, Simple Analytics, Usermaven.
- **Category B (Server-side)**: Amplitude, Clicky, Comscore, Heap, HubSpot, Kissmetrics, Mixpanel, PostHog, Segment.
- **Category C (Client-side Proxy)**: GA4, Intercom, Pinterest, Facebook Pixel, Chartbeat, Clarity, Yandex, etc.
- **Category D (Infrastructure)**: Datadog, Sentry, New Relic, Better Stack, etc.
- **Category E (Feature Flags)**: LaunchDarkly, Optimizely, Flagsmith, Statsig, GrowthBook, VWO.
- **Category F (BI)**: Power BI, Looker, Databricks, etc.

## Deployment to Koyeb

1. **Push to GitHub**: Create a new repository and push this folder's content.
2. **Koyeb App**: Create a new App on [Koyeb](https://app.koyeb.com/).
3. **Select Repository**: Connect your GitHub repository.
4. **Configuration**:
   - **Service Type**: Docker (it will automatically detect the `Dockerfile`).
   - **Ports**: Set to `3000` (HTTP).
   - **Environment Variables**: Copy variables from `.env.example` to the Koyeb secret manager and apply them to the service.
5. **Deploy**: Click Deploy. Koyeb will build the image using Bun and start the server.

## Local Development

```bash
# Install dependencies
bun install

# Run in development mode
bun --watch src/index.ts

# Build and run
bun run build
bun run start
```

## API Usage

### Track Event
**POST** `/`
```json
{
  "e": "button_click",
  "p": {
    "button_id": "signup_primary",
    "location": "hero"
  },
  "ctx": {
    "uid": "user_123",
    "url": "https://example.com/pricing",
    "ua": "Mozilla/5.0...",
    "ts": 1715600000000
  }
}
```

### Batch Tracking
**POST** `/batch`
```json
[
  { "e": "page_view", "p": {}, "ctx": { ... } },
  { "e": "scroll", "p": { "depth": 50 }, "ctx": { ... } }
]
```

### Health Check
**GET** `/health` -> `200 OK`

## License
MIT
