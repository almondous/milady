---
title: "Blooio Plugin"
sidebarTitle: "Blooio"
description: "Blooio connector for Milady — iMessage and SMS messaging via the Blooio API."
---

The Blooio plugin connects Milady agents to iMessage and SMS via the Blooio cloud API, enabling cross-platform text messaging without requiring macOS.

**Package:** `@elizaos/plugin-blooio`

## Installation

```bash
milady plugins install blooio
```

## Setup

### 1. Get a Blooio API Key

1. Sign up at Blooio and obtain an API key
2. Configure a phone number for sending/receiving messages

### 2. Configure Milady

```json
{
  "connectors": {
    "blooio": {
      "apiKey": "YOUR_API_KEY"
    }
  }
}
```

Or via environment variable:

```bash
export BLOOIO_API_KEY=YOUR_API_KEY
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `apiKey` | Yes | Blooio API key |
| `fromNumber` | No | Phone number for outgoing messages |
| `webhookSecret` | No | Webhook verification secret |
| `webhookUrl` | No | Webhook URL for incoming messages |
| `webhookPort` | No | Webhook listener port |
| `baseUrl` | No | Blooio API base URL |
| `enabled` | No | Set `false` to disable |
| `dmPolicy` | No | DM handling policy (default: `"pairing"`) |

## Features

- **iMessage and SMS** — Send and receive text messages via Blooio API
- **Cross-platform** — No macOS requirement (unlike native iMessage)
- **Webhook support** — Receive incoming messages via webhooks
- **Multi-account** — Supports multiple accounts via `accounts` map

## Auto-Enable

The plugin auto-enables when `connectors.blooio` contains an `apiKey`.

## Related

- [iMessage Plugin](/plugin-registry/platform/imessage) — Native macOS iMessage integration
- [BlueBubbles Plugin](/plugin-registry/platform/bluebubbles) — iMessage via BlueBubbles bridge
- [Connectors Guide](/guides/connectors) — General connector documentation
