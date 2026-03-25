---
title: "Qwen Plugin"
sidebarTitle: "Qwen"
description: "Alibaba Qwen model provider for Milady — access Qwen language models."
---

The Qwen plugin connects Milady agents to Alibaba's Qwen model family, providing access to Qwen's language and multimodal models.

**Package:** `@elizaos/plugin-qwen`

## Installation

```bash
milady plugins install qwen
```

## Configuration

Qwen does not have a dedicated auto-enable environment variable. Enable it via an auth profile or the plugin allowlist.

### milady.json Example

```json
{
  "auth": {
    "profiles": {
      "default": {
        "provider": "qwen"
      }
    }
  }
}
```

Or enable via the `plugins` allowlist:

```json
{
  "plugins": {
    "allow": ["qwen"]
  }
}
```

## Supported Models

| Model | Best For |
|-------|---------|
| `qwen-max` | Complex reasoning and generation |
| `qwen-plus` | Balanced performance and cost |
| `qwen-turbo` | Fast, cost-efficient tasks |

## Features

- Text generation and chat
- Streaming responses
- Tool use (function calling)
- Vision capabilities (Qwen-VL models)

## Related

- [DeepSeek Plugin](/plugin-registry/llm/deepseek) — Another strong reasoning model
- [Together Plugin](/plugin-registry/llm/together) — Host open-source models including Qwen variants
- [Model Providers](/model-providers) — Compare all providers
