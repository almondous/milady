---
title: "milady doctor"
sidebarTitle: "doctor"
description: "Run diagnostics to verify your Milady installation, configuration, and environment."
---

The `doctor` command runs a suite of diagnostic checks to verify that your Milady installation is healthy and properly configured. It inspects the runtime environment, configuration, API key availability, storage, and network connectivity, then prints a structured report with pass/fail/warn indicators and suggested fixes.

## Usage

```bash
milady doctor [options]
```

## Options

| Flag | Type | Default | Description |
|------|------|---------|-------------|
| `--no-ports` | boolean | false | Skip port availability checks |
| `--fix` | boolean | false | Automatically fix issues where possible (runs safe `eliza` sub-commands) |
| `--json` | boolean | false | Output results as JSON (CI-friendly) |

## Diagnostic Checks

### System

| Check | Pass Condition |
|-------|---------------|
| Runtime | Bun >= 1.0 or Node.js >= 22 detected |
| node_modules | `node_modules/` exists in the project root |
| Build artifacts | `dist/entry.js` exists (warn if missing — running from source) |
| Eliza workspace | `../eliza` directory exists with `package.json` (optional — only for local @elizaos development) |

### Configuration

| Check | Pass Condition |
|-------|---------------|
| Config file | `~/.milady/milady.json` exists and is valid JSON |
| Model API key | At least one model provider API key is set in the environment |
| Host binding | API bind address and token are configured securely |

### Storage

| Check | Pass Condition |
|-------|---------------|
| State directory | `~/.milady/` exists and is writable |
| Database | Database directory is present (warn if not yet initialized) |
| Disk space | >= 1 GB free on the state volume |

### Network

| Check | Pass Condition |
|-------|---------------|
| Port 31337 (API) | Available or correctly in use |
| Port 2138 (UI) | Available or correctly in use |

Port checks are skipped with `--no-ports`.

## Examples

```bash
# Run all checks
milady doctor

# Auto-fix issues (runs safe sub-commands like `eliza setup`)
milady doctor --fix

# CI-friendly JSON output (exits 1 on failure)
milady doctor --json

# Skip network port checks
milady doctor --no-ports
```

## Output

The human-readable output groups results by category:

```
  System
  ✓ Runtime              Bun 1.2.5
  ✓ node_modules         /path/to/milady/node_modules
  ✓ Build artifacts      /path/to/milady/dist
  ⚠ Eliza workspace      Not found at ../eliza (optional)

  Configuration
  ✓ Config file          /home/user/.milady/milady.json
  ✓ Model API key        ANTHROPIC_API_KEY set (Anthropic)
  ✓ Host binding         Loopback only (default)

  Storage
  ✓ State directory      /home/user/.milady
  ✓ Database             /home/user/.milady/workspace/.eliza/.elizadb
  ✓ Disk space           42.1 GB free

  Network
  ✓ Port 31337           Available
  ✓ Port 2138            Available

  Everything looks good. Ready to run milady start.
```

Failed checks include a `fix:` suggestion. Checks marked as auto-fixable are run automatically when using `--fix`.

## Related

- [milady setup](/cli/setup) -- initialize the workspace
- [milady config](/cli/config) -- inspect configuration values
- [milady models](/cli/models) -- verify model provider key configuration
- [Environment Variables](/cli/environment) -- environment variables that affect diagnostics
