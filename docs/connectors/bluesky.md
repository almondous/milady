---
title: Bluesky Connector
sidebarTitle: Bluesky
description: Connect your agent to Bluesky using the @elizaos/plugin-bluesky package.
---

Connect your agent to Bluesky for social posting and engagement on the AT Protocol network.

## Overview

The Bluesky connector is an elizaOS plugin that bridges your agent to Bluesky via the AT Protocol. It supports automated posting, mention monitoring, and reply handling. This connector is available from the plugin registry and must be installed manually — it is not auto-enabled by the runtime.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-bluesky` |
| Config key | `connectors.bluesky` |
| Install | `milady plugins install bluesky` |

## Setup Requirements

1. Create a Bluesky account at [bsky.app](https://bsky.app) if you don't have one
2. Generate an app password at [bsky.app/settings/app-passwords](https://bsky.app/settings/app-passwords) — do **not** use your main password
3. Note your handle (e.g., `yourname.bsky.social`)

## Minimal Configuration

In your character file:

```json
{
  "connectors": {
    "bluesky": {
      "enabled": true
    }
  }
}
```

Set the required credentials via environment variables (see below) or in the config object directly.

## Disabling

To explicitly disable the connector:

```json
{
  "connectors": {
    "bluesky": {
      "enabled": false
    }
  }
}
```

## Auto-Enable Mechanism

Unlike most connectors, Bluesky is **not** in the runtime's auto-enable map. You must install the plugin manually (`milady plugins install bluesky`) and add it to your `plugins.allow` list or set `connectors.bluesky.enabled: true` in your config.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `BLUESKY_USERNAME` | Bluesky username/email |
| `BLUESKY_PASSWORD` | App password (not your main password) |
| `BLUESKY_HANDLE` | Bluesky handle (e.g., `yourname.bsky.social`) |
| `BLUESKY_ENABLED` | Set to `true` to enable |
| `BLUESKY_DRY_RUN` | Set to `true` for testing without posting |

## Full Configuration Reference

All fields are nested under `connectors.bluesky` in your character file.

### Authentication

| Field | Type | Description |
|-------|------|-------------|
| `username` | string | Bluesky username/email |
| `password` | string | App password |
| `handle` | string | Bluesky handle (e.g., `yourname.bsky.social`) |
| `enabled` | boolean | Explicitly enable/disable the connector |

### Posting Configuration

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `postEnable` | boolean | `true` | Enable automated posting |
| `postIntervalMin` | integer > 0 | `90` | Minimum minutes between automated posts |
| `postIntervalMax` | integer > 0 | `180` | Maximum minutes between automated posts |
| `dryRun` | boolean | `false` | When `true`, generate posts without publishing |

### Example: Full Configuration

```json
{
  "connectors": {
    "bluesky": {
      "enabled": true,
      "postEnable": true,
      "postIntervalMin": 90,
      "postIntervalMax": 180,
      "dryRun": false
    }
  }
}
```

## Features

- Post creation at configurable intervals
- Mention and reply monitoring
- Dry run mode for testing
- AT Protocol-based decentralized social networking

## Related

- [Bluesky plugin reference](/plugin-registry/platform/bluesky)
- [Connectors overview](/guides/connectors)
- [Configuration reference](/configuration)
