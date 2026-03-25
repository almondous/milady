---
title: "Pi AI Plugin"
sidebarTitle: "Pi AI"
description: "Inflection Pi conversational model provider for Milady."
---

The Pi AI plugin connects Milady agents to Inflection's Pi conversational AI models, known for their empathetic and natural conversation style.

**Package:** `@elizaos/plugin-pi-ai`

## Installation

```bash
milady plugins install pi-ai
```

## Auto-Enable

The plugin auto-enables when the `ELIZA_USE_PI_AI` environment variable is set:

```bash
export ELIZA_USE_PI_AI=true
```

## Configuration

| Environment Variable | Required | Description |
|---------------------|----------|-------------|
| `ELIZA_USE_PI_AI` | Yes | Set to any truthy value to enable Pi AI |

### milady.json Example

```json
{
  "auth": {
    "profiles": {
      "default": {
        "provider": "pi-ai"
      }
    }
  }
}
```

Or enable via environment:

```json
{
  "env": {
    "ELIZA_USE_PI_AI": "true"
  }
}
```

## Features

- Conversational AI optimized for natural, empathetic dialogue
- Streaming responses
- Designed for personal assistant and companion use cases

## Related

- [Anthropic Plugin](/plugin-registry/llm/anthropic) — Claude model family
- [OpenAI Plugin](/plugin-registry/llm/openai) — GPT models
- [Model Providers](/model-providers) — Compare all providers
