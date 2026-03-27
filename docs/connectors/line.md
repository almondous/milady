---
title: LINE Connector
sidebarTitle: LINE
description: Connect your agent to LINE using the @elizaos/plugin-line package.
---

Connect your agent to LINE for bot messaging and customer conversations.

## Overview

The LINE connector is an elizaOS plugin that bridges your agent to LINE Messaging API. It supports rich message types, group chat, and webhook-based event handling. This connector is available from the plugin registry.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-line` |
| Config key | `connectors.line` |
| Install | `milady plugins install line` |

## Setup Requirements

- LINE Channel access token
- LINE Channel secret
- Create a Messaging API channel at [developers.line.biz](https://developers.line.biz)

## Configuration

```json
{
  "connectors": {
    "line": {
      "enabled": true
    }
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `LINE_CHANNEL_ACCESS_TOKEN` | Channel access token from LINE Developer Console | yes |
| `LINE_CHANNEL_SECRET` | Channel secret for webhook verification | no |
| `LINE_WEBHOOK_PATH` | Custom webhook path | no |
| `LINE_DM_POLICY` | DM policy (`allow`, `deny`, or `allowlist`) | no |
| `LINE_GROUP_POLICY` | Group message policy (`allow` or `deny`) | no |
| `LINE_ALLOW_FROM` | Comma-separated list of allowed user IDs | no |
| `LINE_ENABLED` | Enable or disable the connector | no |

## Features

- Bot messaging and customer conversations
- Rich message types (text, sticker, image, video)
- Group chat support
- Webhook-based event handling

## Related

- [Connectors overview](/guides/connectors#line)
