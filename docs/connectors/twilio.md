---
title: Twilio Connector
sidebarTitle: Twilio
description: Connect your agent to Twilio for SMS and voice using the @elizaos/plugin-twilio package.
---

Connect your agent to Twilio for SMS messaging and voice call capabilities.

## Overview

The Twilio connector is an elizaOS plugin that bridges your agent to Twilio's communication APIs. It supports inbound and outbound SMS, as well as voice call capabilities. This connector is available from the plugin registry.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-twilio` |
| Config key | `connectors.twilio` |
| Install | `milady plugins install twilio` |

## Setup Requirements

- Twilio Account SID and Auth Token
- A Twilio phone number

## Configuration

```json
{
  "connectors": {
    "twilio": {
      "enabled": true
    }
  }
}
```

## Environment Variables

### SMS

| Variable | Description | Required |
|----------|-------------|----------|
| `TWILIO_ACCOUNT_SID` | Twilio Account SID | yes |
| `TWILIO_AUTH_TOKEN` | Twilio Auth Token | yes |
| `TWILIO_PHONE_NUMBER` | Twilio phone number for sending/receiving | no |
| `TWILIO_WEBHOOK_URL` | Webhook callback URL | no |
| `TWILIO_WEBHOOK_PORT` | Webhook listener port | no |

### Voice Calls

| Variable | Description | Required |
|----------|-------------|----------|
| `VOICE_CALL_ENABLED` | Enable voice call support | no |
| `VOICE_CALL_PROVIDER` | Voice call provider selection | no |
| `VOICE_CALL_FROM_NUMBER` | Outbound caller ID | no |
| `VOICE_CALL_TO_NUMBER` | Default outbound destination | no |
| `VOICE_CALL_WEBHOOK_PORT` | Voice webhook listener port | no |
| `VOICE_CALL_WEBHOOK_PATH` | Voice webhook path | no |
| `VOICE_CALL_PUBLIC_URL` | Public URL for voice webhooks | no |
| `VOICE_CALL_MAX_DURATION_SECONDS` | Max call duration in seconds | no |
| `VOICE_CALL_MAX_CONCURRENT_CALLS` | Max concurrent calls | no |
| `VOICE_CALL_INBOUND_POLICY` | Inbound call policy | no |
| `VOICE_CALL_ALLOW_FROM` | Comma-separated allowed caller IDs | no |
| `VOICE_CALL_INBOUND_GREETING` | Greeting message for inbound calls | no |

## Features

- SMS messaging (send and receive)
- Voice call capabilities
- Webhook-based inbound message handling

## Related

- [Connectors overview](/guides/connectors#twilio)
