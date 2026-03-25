---
title: "milady doctor"
sidebarTitle: "doctor"
description: "Run diagnostics to verify your Milady installation."
---

The `doctor` command runs a suite of diagnostic checks to verify that your Milady installation is healthy and properly configured. It inspects the runtime environment, configuration, storage, and network connectivity, then prints a structured report with pass/fail indicators and suggested fixes.

## Usage

```bash
milady doctor [options]
```

## Options

| Flag | Type | Default | Description |
|------|------|---------|-------------|
| `--fix` | boolean | `false` | Automatically fix issues where possible (only auto-runs safe `eliza` sub-commands) |
| `--json` | boolean | `false` | Output results as JSON (CI-friendly). Exits with code 1 if any check fails |
| `--no-ports` | boolean | `false` | Skip port availability checks |

Global flags:

| Flag | Description |
|------|-------------|
| `-v, --version` | Print the current Milady version and exit |
| `--help`, `-h` | Show help for this command |
| `--profile <name>` | Use a named configuration profile (state dir becomes `~/.milady-<name>/`) |
| `--dev` | Shorthand for `--profile dev` (also sets the gateway port to `19001`) |
| `--verbose` | Enable informational runtime logs |
| `--debug` | Enable debug-level runtime logs |
| `--no-color` | Disable ANSI colors |

## Diagnostic Checks

Checks are grouped into four categories:

### System

| Check | Pass Condition |
|-------|---------------|
| Runtime version | Bun >= 1.0 or Node.js meets minimum version |
| Config file readable | `~/.milady/milady.json` exists and is valid JSON |
| State directory writable | `~/.milady/` can be written to |

### Configuration

| Check | Pass Condition |
|-------|---------------|
| Config file valid | File parses without errors and matches expected schema |
| Workspace directory | Workspace directory exists and contains bootstrap files |
| At least one model provider | One or more model provider API keys are set |

### Storage

| Check | Pass Condition |
|-------|---------------|
| Disk space | Sufficient free disk space available |
| Database accessible | SQLite database is readable and writable |

### Network

| Check | Pass Condition |
|-------|---------------|
| API server reachable | Port `2138` (or `MILADY_PORT`) responds to a TCP probe |

## Examples

```bash
# Run all checks
milady doctor

# Output JSON for CI pipelines
milady doctor --json

# Auto-fix issues where possible
milady doctor --fix

# Skip network port checks
milady doctor --no-ports
```

## Output

Human-readable output groups results by category:

```
Eliza Health Check

  System
  ✓ Runtime              Bun 1.2.x
  ✓ Config file          valid JSON

  Configuration
  ✓ Workspace            /home/you/.milady/workspace
  ✓ Model provider       Anthropic (Claude)

  Storage
  ✓ Disk space           42 GB free
  ✓ Database             accessible

  Network
  ✓ API port             2138 available

  Everything looks good. Ready to run milady start.
```

If issues are found:

```
  ✗ Model provider       no API keys configured
      fix: milady setup

  1 issue found. Run milady doctor --fix to auto-remediate.
```

### JSON Output

With `--json`, the output is a JSON object:

```json
{
  "summary": { "pass": 6, "warn": 0, "fail": 1, "skip": 0 },
  "checks": [
    {
      "label": "Runtime",
      "status": "pass",
      "category": "system",
      "detail": "Bun 1.2.x"
    }
  ]
}
```

## Auto-Fix Behavior

When `--fix` is passed, the doctor attempts to auto-remediate failing checks that are marked as safe to fix automatically. Only `eliza` sub-commands are auto-run (e.g., `eliza setup`). Other fixes (like `chmod` or manual steps) are displayed but not executed automatically.

## Related

- [milady setup](/cli/setup) -- initialize the workspace
- [milady config](/cli/config) -- inspect configuration values
- [milady models](/cli/models) -- verify model provider key configuration
- [milady plugins test](/cli/plugins) -- validate custom drop-in plugins
- [Environment Variables](/cli/environment) -- all environment variables that affect diagnostics
