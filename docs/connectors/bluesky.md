---
title: Bluesky Connector
sidebarTitle: Bluesky
description: Connect your agent to Bluesky using the @elizaos/plugin-bluesky package.
---

Connect your agent to Bluesky for social posting and engagement on the AT Protocol network.

## Overview

The Bluesky connector is an elizaOS plugin that bridges your agent to Bluesky via the AT Protocol. It supports automated posting, mention monitoring, and reply handling. This connector is available from the plugin registry.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-bluesky` |
| Config key | `connectors.bluesky` |
| Install | `milady plugins install bluesky` |

## Setup Requirements

- Bluesky account credentials (handle and app password)
- Generate an app password at [bsky.app/settings/app-passwords](https://bsky.app/settings/app-passwords)

## Configuration

```json
{
  "connectors": {
    "bluesky": {
      "enabled": true,
      "postEnable": true,
      "postIntervalMin": 90,
      "postIntervalMax": 180
    }
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `BLUESKY_HANDLE` | Bluesky handle (e.g., `yourname.bsky.social`) | yes |
| `BLUESKY_PASSWORD` | App password (not your main password) | yes |
| `BLUESKY_ENABLED` | Set to `true` to enable | no |
| `BLUESKY_DRY_RUN` | Set to `true` for testing without posting | no |
| `BLUESKY_SERVICE` | PDS instance URL (default: `https://bsky.social`) | no |
| `BLUESKY_MAX_POST_LENGTH` | Max characters per post (default: 300) | no |
| `BLUESKY_POLL_INTERVAL` | Polling interval in seconds (default: 60) | no |
| `BLUESKY_ENABLE_POSTING` | Enable automated posting | no |
| `BLUESKY_POST_INTERVAL_MIN` | Min seconds between posts | no |
| `BLUESKY_POST_INTERVAL_MAX` | Max seconds between posts | no |
| `BLUESKY_ENABLE_ACTION_PROCESSING` | Enable action processing (likes, reposts) | no |
| `BLUESKY_ACTION_INTERVAL` | Interval for action processing | no |
| `BLUESKY_POST_IMMEDIATELY` | Post immediately without waiting | no |
| `BLUESKY_MAX_ACTIONS_PROCESSING` | Max actions to process per cycle | no |
| `BLUESKY_ENABLE_DMS` | Enable direct message handling | no |

## Features

- Post creation at configurable intervals
- Mention and reply monitoring
- Dry run mode for testing
- AT Protocol-based decentralized social networking

## Related

- [Connectors overview](/guides/connectors#bluesky)
