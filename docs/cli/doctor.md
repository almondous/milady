---
title: "milady doctor"
sidebarTitle: "doctor"
description: "Run diagnostics to verify your Milady installation and configuration."
---

The `doctor` command runs a suite of diagnostic checks to verify that your Milady installation is healthy and properly configured. It inspects the runtime environment, configuration, storage, and network connectivity, then prints a structured report with pass/fail indicators and suggested fixes.

## Usage

```bash
milady doctor
```

## Diagnostic Checks

### System

| Check | Pass Condition |
|-------|---------------|
| Node.js / Bun version | Runtime meets minimum version requirement |
| CLI version | Installed version matches the latest on the active channel |

### Configuration

| Check | Pass Condition |
|-------|---------------|
| Config file readable | `~/.milady/milady.json` exists and is valid JSON |
| Config file valid | File parses without errors and matches the expected schema |
| Config path resolution | `MILADY_STATE_DIR` and `MILADY_CONFIG_PATH` resolve to accessible paths |
| At least one model provider configured | One or more model provider API keys detected |

### Storage

| Check | Pass Condition |
|-------|---------------|
| State directory writable | `~/.milady/` can be written to |
| Workspace directory | Workspace directory exists and contains bootstrap files |

### Network

| Check | Pass Condition |
|-------|---------------|
| API server reachable | Port `2138` (or `MILADY_PORT`) responds to a TCP probe |
| npm registry reachable | The plugin registry endpoint is accessible |

## Model Provider Detection

The doctor command checks for the following API keys:

| Environment Variable | Provider |
|---------------------|----------|
| `ANTHROPIC_API_KEY` / `CLAUDE_API_KEY` | Anthropic (Claude) |
| `OPENAI_API_KEY` | OpenAI |
| `GOOGLE_API_KEY` / `GOOGLE_GENERATIVE_AI_API_KEY` | Google (Gemini) |
| `GROQ_API_KEY` | Groq |
| `XAI_API_KEY` / `GROK_API_KEY` | xAI (Grok) |
| `OPENROUTER_API_KEY` | OpenRouter |
| `DEEPSEEK_API_KEY` | DeepSeek |
| `TOGETHER_API_KEY` | Together AI |
| `MISTRAL_API_KEY` | Mistral |
| `COHERE_API_KEY` | Cohere |
| `PERPLEXITY_API_KEY` | Perplexity |
| `ZAI_API_KEY` / `Z_AI_API_KEY` | Zai |
| `AI_GATEWAY_API_KEY` / `AIGATEWAY_API_KEY` | Vercel AI Gateway |
| `ELIZAOS_CLOUD_API_KEY` | elizaOS Cloud |
| `OLLAMA_BASE_URL` | Ollama (local) |

## Related

- [milady setup](/cli/setup) -- initialize the workspace
- [milady config](/cli/config) -- inspect configuration values
- [milady models](/cli/models) -- verify model provider key configuration
- [milady plugins test](/cli/plugins) -- validate custom drop-in plugins
- [Environment Variables](/cli/environment) -- all environment variables that affect diagnostics
