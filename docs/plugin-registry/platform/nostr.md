---
title: "Nostr Plugin"
sidebarTitle: "Nostr"
description: "Nostr connector for Milady — decentralized social posting and DMs via relay network."
---

The Nostr plugin connects Milady agents to the Nostr decentralized protocol, enabling posting, DMs, and relay-based social interactions.

**Package:** `@elizaos/plugin-nostr`

## Installation

```bash
milady plugins install nostr
```

## Setup

### 1. Generate a Nostr Key Pair

If you don't have one, generate a Nostr private key (nsec or 64-character hex format).

### 2. Configure Milady

```json
{
  "connectors": {
    "nostr": {
      "privateKey": "nsec1...",
      "relays": ["wss://relay.damus.io"]
    }
  }
}
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `privateKey` | Yes | Nostr private key (nsec bech32 or 64-char hex) |
| `relays` | No | Array of relay WebSocket URLs (default: `wss://relay.damus.io`) |
| `enabled` | No | Set `false` to disable |
| `dmPolicy` | No | DM handling policy (default: `"pairing"`) |

## Features

- **Decentralized posting** — Publish notes (kind 1 events) to relay network
- **DMs** — Send and receive encrypted direct messages
- **Relay support** — Connect to one or more Nostr relays
- **Key-based identity** — Agent identity tied to Nostr key pair
- **Multi-account** — Supports multiple keys via `accounts` map

## Auto-Enable

The plugin auto-enables when `connectors.nostr` contains a `privateKey` or equivalent auth field.

## Related

- [Farcaster Plugin](/plugin-registry/platform/farcaster) — Farcaster social integration
- [Twitter Plugin](/plugin-registry/platform/twitter) — Twitter/X integration
- [Connectors Guide](/guides/connectors) — General connector documentation
