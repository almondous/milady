---
title: "Zai Plugin"
sidebarTitle: "Zai"
description: "Homunculus Labs Zai model provider for Milady."
---

The Zai plugin connects Milady agents to Homunculus Labs' Zai model API.

**Package:** `@homunculuslabs/plugin-zai`

## Installation

```bash
milady plugins install zai
```

## Auto-Enable

The plugin auto-enables when `ZAI_API_KEY` is present:

```bash
export ZAI_API_KEY=your-zai-api-key
```

## Configuration

| Environment Variable | Required | Description |
|---------------------|----------|-------------|
| `ZAI_API_KEY` | Yes | Zai API key from Homunculus Labs |

### milady.json Example

```json
{
  "auth": {
    "profiles": {
      "default": {
        "provider": "zai"
      }
    }
  }
}
```

Or set via environment:

```json
{
  "env": {
    "ZAI_API_KEY": "your-zai-api-key"
  }
}
```

## Features

- Text generation and chat
- Streaming responses

## Related

- [OpenRouter Plugin](/plugin-registry/llm/openrouter) — Route between multiple providers
- [Model Providers](/model-providers) — Compare all providers
