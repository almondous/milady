---
title: "MiniMax Plugin"
sidebarTitle: "MiniMax"
description: "MiniMax model provider for Milady — access MiniMax language models."
---

The MiniMax plugin connects Milady agents to MiniMax's language model API.

**Package:** `@elizaos/plugin-minimax`

## Installation

```bash
milady plugins install minimax
```

## Configuration

MiniMax does not have a dedicated auto-enable environment variable. Enable it via an auth profile or the plugin allowlist.

### milady.json Example

```json
{
  "auth": {
    "profiles": {
      "default": {
        "provider": "minimax"
      }
    }
  }
}
```

Or enable via the `plugins` allowlist:

```json
{
  "plugins": {
    "allow": ["minimax"]
  }
}
```

## Features

- Text generation and chat
- Streaming responses
- Long-context support

## Related

- [OpenAI Plugin](/plugin-registry/llm/openai) — GPT models
- [Model Providers](/model-providers) — Compare all providers
