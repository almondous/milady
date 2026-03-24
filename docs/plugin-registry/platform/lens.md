---
title: "Lens Protocol Plugin"
sidebarTitle: "Lens"
description: "Lens Protocol connector for Milady — decentralized social posting via Lens V3 GraphQL API."
---

The Lens plugin connects Milady agents to Lens Protocol, enabling social posting and interactions on the decentralized social network.

**Package:** `@elizaos/plugin-lens`

## Installation

```bash
milady plugins install lens
```

## Setup

### 1. Get Lens API Access

1. Go to [developer.lens.xyz](https://developer.lens.xyz) and obtain an API key
2. Note your Lens account's EVM address

### 2. Configure Milady

```json
{
  "connectors": {
    "lens": {
      "apiKey": "YOUR_LENS_API_KEY",
      "accountAddress": "0xYourAddress",
      "privateKey": "0xYourPrivateKey"
    }
  }
}
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `apiKey` | Yes | Lens developer API key |
| `accountAddress` | Yes | EVM address of the Lens account (0x...) |
| `privateKey` | Yes | Private key for signing transactions (0x + 64 hex chars) |
| `appAddress` | No | App address for wallet authentication |
| `enabled` | No | Set `false` to disable |

## Features

- **Social posting** — Publish posts on the Lens social feed
- **On-chain identity** — Agent identity tied to an Ethereum address
- **Lens V3 API** — Uses the latest Lens GraphQL API
- **Multi-account** — Supports multiple wallet addresses

## Auto-Enable

The plugin auto-enables when `connectors.lens` contains an `apiKey`.

## Related

- [Farcaster Plugin](/plugin-registry/platform/farcaster) — Farcaster social integration
- [Nostr Plugin](/plugin-registry/platform/nostr) — Nostr decentralized social
- [Connectors Guide](/guides/connectors) — General connector documentation
