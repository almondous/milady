---
title: "Feishu/Lark Plugin"
sidebarTitle: "Feishu/Lark"
description: "Feishu/Lark connector for Milady — workplace messaging for Chinese and global markets."
---

The Feishu plugin connects Milady agents to Feishu (China) or Lark (global), enabling messaging in DMs and group chats within the workplace platform.

**Package:** `@elizaos/plugin-feishu`

## Installation

```bash
milady plugins install feishu
```

## Setup

### 1. Create a Feishu/Lark App

1. Go to [open.feishu.cn](https://open.feishu.cn) (Feishu) or [open.larksuite.com](https://open.larksuite.com) (Lark)
2. Create a new custom app
3. Note the **App ID** (format: `cli_xxx`) and **App Secret**
4. Enable the bot capability and relevant permissions

### 2. Configure Milady

```json
{
  "connectors": {
    "feishu": {
      "appId": "cli_xxx",
      "appSecret": "YOUR_APP_SECRET",
      "domain": "feishu.cn"
    }
  }
}
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `appId` | Yes | Feishu/Lark App ID (format: `cli_xxx`) |
| `appSecret` | Yes | App secret |
| `domain` | No | `"feishu.cn"` (China) or `"larksuite.com"` (global) |
| `enabled` | No | Set `false` to disable |
| `dmPolicy` | No | DM handling policy (default: `"pairing"`) |

## Features

- **DMs** — 1-on-1 conversations with users
- **Group chats** — Participates in group conversations
- **Dual platform** — Works with both Feishu (China) and Lark (global)
- **Bot messaging** — Full bot API integration

## Auto-Enable

The plugin auto-enables when `connectors.feishu` contains an `appId` or equivalent auth field.

## Related

- [Slack Plugin](/plugin-registry/platform/slack) — Slack workspace integration
- [MS Teams Plugin](/plugin-registry/platform/msteams) — Microsoft Teams integration
- [Connectors Guide](/guides/connectors) — General connector documentation
