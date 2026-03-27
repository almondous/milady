---
title: Nextcloud Talk Connector
sidebarTitle: Nextcloud Talk
description: Connect your agent to Nextcloud Talk using the @elizaos/plugin-nextcloud-talk package.
---

Connect your agent to Nextcloud Talk for self-hosted collaboration messaging.

## Overview

The Nextcloud Talk connector is an elizaOS plugin that bridges your agent to Nextcloud Talk rooms. It supports DM and group conversations on self-hosted Nextcloud instances. This connector is available from the plugin registry.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-nextcloud-talk` |
| Config key | `connectors.nextcloud-talk` |
| Install | `milady plugins install nextcloud-talk` |

## Setup Requirements

- Nextcloud server URL and credentials

## Configuration

```json
{
  "connectors": {
    "nextcloud-talk": {
      "enabled": true
    }
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXTCLOUD_URL` | Nextcloud server URL | no |
| `NEXTCLOUD_BOT_SECRET` | Bot secret for authentication | no |
| `NEXTCLOUD_ENABLED` | Enable or disable the connector | no |
| `NEXTCLOUD_WEBHOOK_PORT` | Webhook listener port | no |
| `NEXTCLOUD_WEBHOOK_HOST` | Webhook listener host | no |
| `NEXTCLOUD_WEBHOOK_PATH` | Custom webhook path | no |
| `NEXTCLOUD_WEBHOOK_PUBLIC_URL` | Public URL for webhook callbacks | no |
| `NEXTCLOUD_ALLOWED_ROOMS` | Comma-separated list of allowed room IDs | no |

## Features

- Room-based messaging
- DM and group conversation support
- Self-hosted collaboration platform integration

## Related

- [Connectors overview](/guides/connectors#nextcloud-talk)
