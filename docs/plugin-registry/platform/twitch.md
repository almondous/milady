---
title: "Twitch Plugin"
sidebarTitle: "Twitch"
description: "Twitch connector for Milady — live chat integration with channel events and OAuth support."
---

The Twitch plugin connects Milady agents to Twitch live chat, enabling real-time chat participation in Twitch channels.

**Package:** `@elizaos/plugin-twitch`

## Installation

```bash
milady plugins install twitch
```

## Setup

### 1. Create a Twitch Application

1. Go to [dev.twitch.tv/console](https://dev.twitch.tv/console)
2. Register a new application
3. Note the **Client ID** and generate a **Client Secret**

### 2. Get an Access Token

Generate an OAuth access token with the required scopes (chat:read, chat:edit).

### 3. Configure Milady

```json
{
  "connectors": {
    "twitch": {
      "accessToken": "YOUR_ACCESS_TOKEN",
      "clientId": "YOUR_CLIENT_ID",
      "channels": ["channel_name"]
    }
  }
}
```

Or via environment variable:

```bash
export TWITCH_ACCESS_TOKEN=YOUR_ACCESS_TOKEN
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `accessToken` | Yes | Twitch OAuth access token |
| `clientId` | No | Twitch application client ID |
| `clientSecret` | No | Twitch application client secret |
| `refreshToken` | No | OAuth refresh token for automatic renewal |
| `channels` | No | Array of Twitch channel names to join |
| `enabled` | No | Set `false` to disable |

## Features

- **Live chat** — Participates in Twitch channel chat
- **Channel events** — Responds to chat commands and events
- **OAuth** — Supports token refresh for long-running sessions
- **Multi-channel** — Operates across multiple Twitch channels
- **Multi-account** — Supports multiple Twitch accounts via `accounts` map

## Auto-Enable

The plugin auto-enables when `connectors.twitch` contains an `accessToken`.

## Related

- [Discord Plugin](/plugin-registry/platform/discord) — Discord bot integration
- [Connectors Guide](/guides/connectors) — General connector documentation
