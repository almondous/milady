---
title: Zalo Connector
sidebarTitle: Zalo
description: Connect your agent to Zalo using the @elizaos/plugin-zalo package.
---

Connect your agent to Zalo for Official Account messaging and support workflows.

## Overview

The Zalo connector is an elizaOS plugin that bridges your agent to the Zalo platform via the Official Account API. This connector is available from the plugin registry. A personal-account variant is also available as `@elizaos/plugin-zalouser`.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-zalo` |
| Config key | `connectors.zalo` |
| Install | `milady plugins install zalo` |

## Setup Requirements

- Zalo Official Account (OA) access token

## Configuration

```json
{
  "connectors": {
    "zalo": {
      "enabled": true
    }
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ZALO_ACCESS_TOKEN` | OA access token | yes |
| `ZALO_SECRET_KEY` | Application secret key | yes |
| `ZALO_REFRESH_TOKEN` | Token refresh credential | no |
| `ZALO_APP_ID` | Application ID | no |
| `ZALO_WEBHOOK_URL` | Webhook callback URL | no |
| `ZALO_WEBHOOK_PATH` | Custom webhook path | no |
| `ZALO_WEBHOOK_PORT` | Webhook listener port | no |
| `ZALO_USE_POLLING` | Use polling instead of webhooks | no |
| `ZALO_PROXY_URL` | Proxy URL for API requests | no |
| `ZALO_ENABLED` | Enable or disable the connector | no |

## Features

- Official Account messaging and support workflows
- Webhook-based message handling
- Customer interaction management

## Related

- [Connectors overview](/guides/connectors#zalo)
