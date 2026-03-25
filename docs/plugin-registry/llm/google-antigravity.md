---
title: "Google Antigravity Plugin"
sidebarTitle: "Google Antigravity"
description: "Google Cloud / Vertex AI model provider for Milady — access Google Cloud models via the Antigravity plugin."
---

The Google Antigravity plugin connects Milady agents to Google Cloud's Vertex AI platform, providing access to Google's model offerings through the Cloud API.

**Package:** `@elizaos/plugin-google-antigravity`

## Installation

```bash
milady plugins install google-antigravity
```

## Auto-Enable

The plugin auto-enables when `GOOGLE_CLOUD_API_KEY` is present:

```bash
export GOOGLE_CLOUD_API_KEY=your-cloud-api-key
```

## Configuration

| Environment Variable | Required | Description |
|---------------------|----------|-------------|
| `GOOGLE_CLOUD_API_KEY` | Yes | Google Cloud API key with Vertex AI access |

### milady.json Example

```json
{
  "auth": {
    "profiles": {
      "default": {
        "provider": "google-antigravity"
      }
    }
  }
}
```

Or enable via the `plugins` allowlist:

```json
{
  "plugins": {
    "allow": ["google-antigravity"]
  }
}
```

## Features

- Google Cloud / Vertex AI model access
- Streaming responses
- Tool use (function calling)
- Vision (multimodal input)

## When to Use This vs. Google Gemini

| Plugin | Use When |
|--------|----------|
| [Google Gemini](/plugin-registry/llm/google-genai) | Using Google AI Studio API keys (`GOOGLE_API_KEY`) |
| **Google Antigravity** | Using Google Cloud / Vertex AI API keys (`GOOGLE_CLOUD_API_KEY`) |

If you have a `GOOGLE_API_KEY` from AI Studio, use the [Google Gemini plugin](/plugin-registry/llm/google-genai) instead.

## Related

- [Google Gemini Plugin](/plugin-registry/llm/google-genai) — Google AI Studio models
- [Model Providers](/model-providers) — Compare all providers
