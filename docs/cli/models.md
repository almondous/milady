---
title: "milady models"
sidebarTitle: "models"
description: "Show configured model providers by checking environment variables."
---

Show the status of all supported AI model providers. The `models` command checks for the presence of each provider's API key environment variable and reports whether each provider is `configured` or `not set`. No API calls are made -- the check is purely local.

## Usage

```bash
milady models
```

## Options

`milady models` takes no options beyond the standard global flags.

| Flag | Description |
|------|-------------|
| `-v, --version` | Print the current Milady version and exit |
| `--help`, `-h` | Show help for this command |
| `--profile <name>` | Use a named configuration profile (state dir becomes `~/.milady-<name>/`) |
| `--dev` | Shorthand for `--profile dev` (also sets the gateway port to `19001`) |
| `--verbose` | Enable informational runtime logs |
| `--debug` | Enable debug-level runtime logs |
| `--no-color` | Disable ANSI colors |

## Example

```bash
milady models
```

## Output

```
[milady] Model providers:
  Anthropic (Claude): configured
  OpenAI (GPT): not set
  Vercel AI Gateway: not set
  Google (Gemini): not set
  Google Antigravity: not set
  Groq: not set
  xAI (Grok): not set
  OpenRouter: not set
  DeepSeek: not set
  Together AI: not set
  Mistral: not set
  Cohere: not set
  Perplexity: not set
  Zai: not set
  Ollama (local): not set
  elizaOS Cloud: not set
```

Each line shows `configured` if the corresponding environment variable is set and non-empty, or `not set` if it is absent or empty.

## Supported Providers

| Environment Variable | Provider | Notes |
|---------------------|----------|-------|
| `ANTHROPIC_API_KEY` | Anthropic (Claude) | Claude 3 and 4 model families |
| `OPENAI_API_KEY` | OpenAI (GPT) | GPT-4o, GPT-4, and other OpenAI models |
| `AI_GATEWAY_API_KEY` | Vercel AI Gateway | Routes requests through the Vercel AI Gateway |
| `GOOGLE_API_KEY` | Google (Gemini) | Gemini model family |
| `GOOGLE_CLOUD_API_KEY` | Google Antigravity | Google Cloud-specific models |
| `GROQ_API_KEY` | Groq | Fast inference via Groq hardware |
| `XAI_API_KEY` | xAI (Grok) | Grok model family |
| `OPENROUTER_API_KEY` | OpenRouter | Unified API for many providers |
| `DEEPSEEK_API_KEY` | DeepSeek | DeepSeek model family |
| `TOGETHER_API_KEY` | Together AI | Together AI inference |
| `MISTRAL_API_KEY` | Mistral | Mistral model family |
| `COHERE_API_KEY` | Cohere | Cohere model family |
| `PERPLEXITY_API_KEY` | Perplexity | Perplexity model family |
| `ZAI_API_KEY` | Zai | Zai model provider |
| `OLLAMA_BASE_URL` | Ollama (local) | Local models via Ollama (URL, not a key) |
| `ELIZAOS_CLOUD_API_KEY` | elizaOS Cloud | Cloud-hosted model inference via elizaOS |

## Setting Provider Keys

Set your API keys as environment variables in your shell profile or `.env` file:

```bash
# In ~/.zshrc or ~/.bashrc
export ANTHROPIC_API_KEY="sk-ant-..."
export OPENAI_API_KEY="sk-..."

# Reload your shell
source ~/.zshrc
```

Or set them inline when running Milady:

```bash
ANTHROPIC_API_KEY="sk-ant-..." milady start
```

## Selecting a Model at Runtime

Use the `/model` slash command in the dashboard to switch models during a session.

## Related

- [milady configure](/cli/configure) -- print provider key guidance to the terminal
- [Environment Variables](/cli/environment) -- complete environment variable reference
- [Model Providers](/runtime/models) -- detailed provider configuration and model IDs
