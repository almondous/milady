---
title: "Twilio Plugin"
sidebarTitle: "Twilio"
description: "Twilio connector for Milady — SMS and voice integration via the Twilio API."
---

The Twilio plugin connects Milady agents to Twilio, enabling SMS messaging and voice interactions through Twilio phone numbers.

**Package:** `@elizaos/plugin-twilio`

## Installation

```bash
milady plugins install twilio
```

## Setup

### 1. Get Your Twilio Credentials

1. Sign up at [twilio.com](https://www.twilio.com/)
2. From the Twilio Console dashboard, copy your **Account SID** and **Auth Token**
3. Purchase or configure a Twilio phone number

### 2. Configure Milady

```json
{
  "connectors": {
    "twilio": {
      "accountSid": "YOUR_ACCOUNT_SID",
      "authToken": "YOUR_AUTH_TOKEN",
      "phoneNumber": "YOUR_PHONE_NUMBER"
    }
  }
}
```

Or via environment variables:

```bash
export TWILIO_ACCOUNT_SID=YOUR_ACCOUNT_SID
export TWILIO_AUTH_TOKEN=YOUR_AUTH_TOKEN
export TWILIO_PHONE_NUMBER=YOUR_PHONE_NUMBER
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `accountSid` | Yes | Twilio Account SID |
| `authToken` | Yes | Twilio Auth Token |
| `phoneNumber` | Yes | Twilio phone number (E.164 format) |
| `enabled` | No | Set `false` to disable (default: `true`) |

## Environment Variables

### SMS

```bash
export TWILIO_ACCOUNT_SID=YOUR_ACCOUNT_SID
export TWILIO_AUTH_TOKEN=YOUR_AUTH_TOKEN
export TWILIO_PHONE_NUMBER=YOUR_PHONE_NUMBER
export TWILIO_WEBHOOK_URL=https://your-domain.com/twilio/webhook
export TWILIO_WEBHOOK_PORT=8080
```

### Voice Calls

```bash
export VOICE_CALL_ENABLED=true
export VOICE_CALL_PROVIDER=twilio
export VOICE_CALL_FROM_NUMBER=+1234567890
export VOICE_CALL_WEBHOOK_PORT=8081
export VOICE_CALL_WEBHOOK_PATH=/voice/webhook
export VOICE_CALL_PUBLIC_URL=https://your-domain.com
export VOICE_CALL_MAX_DURATION_SECONDS=300
export VOICE_CALL_MAX_CONCURRENT_CALLS=5
export VOICE_CALL_INBOUND_POLICY=allow
export VOICE_CALL_ALLOW_FROM=+1234567890,+0987654321
export VOICE_CALL_INBOUND_GREETING="Hello, how can I help you?"
```

## Related

- [Connectors Guide](/guides/connectors) — General connector documentation
