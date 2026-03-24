---
title: "Matrix Plugin"
sidebarTitle: "Matrix"
description: "Matrix connector for Milady — federated chat via Matrix/Element with room and space support."
---

The Matrix plugin connects Milady agents to the Matrix federated messaging protocol, enabling communication in rooms, spaces, and DMs via any Matrix homeserver.

**Package:** `@elizaos/plugin-matrix`

## Installation

```bash
milady plugins install matrix
```

## Setup

### 1. Create a Matrix Account

Create an account on any Matrix homeserver (e.g., matrix.org, or your own Synapse/Dendrite server). You can use Element or any Matrix client.

### 2. Get an Access Token

Generate an access token for the account. You can use the Matrix client API or get it from your client's settings (Element: Settings → Help & About → Access Token).

### 3. Configure Milady

```json
{
  "connectors": {
    "matrix": {
      "token": "YOUR_ACCESS_TOKEN",
      "homeserverUrl": "https://matrix.org"
    }
  }
}
```

Or via environment variable:

```bash
export MATRIX_ACCESS_TOKEN=YOUR_ACCESS_TOKEN
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `token` | Yes | Matrix access token |
| `homeserverUrl` | Yes | Matrix homeserver URL |
| `enabled` | No | Set `false` to disable (default: auto-enabled when token is present) |
| `dmPolicy` | No | DM handling policy (default: `"pairing"`) |
| `rooms` | No | Array of room IDs to join and monitor |

```json
{
  "connectors": {
    "matrix": {
      "token": "YOUR_ACCESS_TOKEN",
      "homeserverUrl": "https://matrix.org",
      "rooms": ["!roomid:matrix.org"],
      "dmPolicy": "pairing"
    }
  }
}
```

## Features

- **Federated messaging** — Works with any Matrix homeserver
- **Rooms and spaces** — Participates in Matrix rooms and spaces
- **DMs** — Private message handling
- **End-to-end encryption** — Supports encrypted rooms (if homeserver supports it)
- **Multi-account** — Supports multiple accounts via `accounts` map

## Auto-Enable

The plugin auto-enables when `connectors.matrix` contains a `token` or `accessToken`.

## Related

- [Signal Plugin](/plugin-registry/platform/signal) — Signal integration
- [Mattermost Plugin](/plugin-registry/platform/mattermost) — Mattermost integration
- [Connectors Guide](/guides/connectors) — General connector documentation
