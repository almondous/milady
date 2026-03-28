---
title: Contributing Guide
description: How to set up a development environment, follow code conventions, and submit pull requests to the Milady project.
---

# Contributing Guide

Welcome to Milady! This guide will help you set up your development environment and contribute effectively.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Environment](#development-environment)
3. [Project Structure](#project-structure)
4. [Building and Testing](#building-and-testing)
5. [Code Style](#code-style)
6. [Pull Request Process](#pull-request-process)
7. [Community](#community)

---

## Getting Started

### Prerequisites

- **Node.js 22 LTS** — Required runtime (`.nvmrc` is pinned)
- **Bun** — Package manager/runtime used by repo scripts
- **Git** — Version control

### Quick Setup

```bash
# Clone the repository
git clone https://github.com/milady-ai/milady.git
cd milady

# Install dependencies (runs postinstall hooks automatically)
bun install

# Build the project
bun run build

# Run in development mode (API on :31337, UI on :2138)
bun run dev
```

---

## Development Environment

### Required Tools

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 22.x LTS | Runtime |
| Bun | Latest | Package management + script runner |
| Git | Latest | Version control |

### Optional Tools

| Tool | Purpose |
|------|---------|
| VS Code | Recommended editor |
| Xcode CLI tools (macOS) | Required for native deps (TensorFlow, canvas) |
| `build-essential` (Linux) | Required for native deps |

### Editor Setup

**VS Code Extensions:**
- Biome (lint + format)
- TypeScript

**Settings (.vscode/settings.json):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "biomejs.biome"
}
```

---

## Monorepo Structure

Milady is a monorepo managed with Bun workspaces.

```
milady/
├── packages/
│   ├── agent/               # elizaOS agent — CLI, API server, runtime loader, plugin maps
│   ├── app-core/            # Main application package — UI components, config, services
│   ├── plugin-wechat/       # WeChat connector plugin (@miladyai/plugin-wechat)
│   ├── ui/                  # Shared UI component library
│   ├── shared/              # Shared utilities
│   ├── types/               # TypeScript type definitions
│   └── vrm-utils/           # VRM avatar utilities
├── apps/
│   ├── app/                 # Main web + desktop UI (Vite + React)
│   │   └── electrobun/      # Electrobun desktop shell
│   └── homepage/            # Marketing site
├── scripts/
│   ├── dev-ui.mjs           # Dev orchestrator (API + Vite)
│   ├── run-node.mjs         # CLI runner (spawns entry.js with NODE_PATH)
│   ├── patch-deps.mjs       # Post-install patches for broken upstream exports
│   └── setup-eliza-workspace.mjs  # Clone + link ../eliza packages
├── skills/                  # Workspace skills
├── docs/                    # Documentation (Mintlify)
├── test/                    # E2E and integration tests
├── deploy/                  # Deployment configs (cloud-agent-template, cloudflare)
├── packaging/               # Platform-specific packaging (Homebrew, MSIX, PyPI)
├── patches/                 # Bun patch-package patches
├── CLAUDE.md                # Agent conventions
├── AGENTS.md                # Repository guidelines
└── CONTRIBUTING.md          # Contribution philosophy
```

### Key Entry Points

| File | Purpose |
|------|---------|
| `packages/app-core/src/entry.ts` | CLI bootstrap (env, log level) |
| `packages/agent/src/runtime/eliza.ts` | Agent loader — sets NODE_PATH, loads plugins dynamically |
| `packages/agent/src/runtime/core-plugins.ts` | Core and optional plugin lists |
| `packages/app-core/src/config/plugin-auto-enable.ts` | Milady-specific plugin auto-enable overrides |
| `scripts/run-node.mjs` | CLI runner (spawns entry.js with NODE_PATH) |
| `scripts/dev-ui.mjs` | Dev server orchestrator (API + Vite) |

---

## Building and Testing

### Build Commands

```bash
# Full build (tsdown + vite)
bun run build

# Typecheck + lint
bun run check

# Desktop app (Electrobun)
bun run dev:desktop
```

### Development Mode

```bash
# API on :31337, UI on :2138 with hot reload
bun run dev

# Desktop app development
bun run dev:desktop

# Desktop with Vite HMR
bun run dev:desktop:watch
```

### Testing

Coverage thresholds: 25% lines, 15% branches. CI fails when coverage falls below these floors.

```bash
# Run all tests (parallel)
bun run test

# End-to-end tests
bun run test:e2e

# Database security + readonly tests
bun run db:check
```

### Test File Conventions

| Pattern | Purpose |
|---------|---------|
| `*.test.ts` | Unit tests (colocated with source) |
| `*.e2e.test.ts` | End-to-end tests |
| `*.live.test.ts` | Live API tests |
| `test/**/*.test.ts` | Integration tests |

### `packages/app-core` in the root Vitest config

The repo root **`vitest.config.ts`** (used by **`bun run test`** → unit shard) includes:

- **`packages/app-core/src/**/*.test.ts`** and **`packages/app-core/src/**/*.test.tsx`** — colocated tests, including TSX, without listing each file.
- **`packages/app-core/test/**/*.test.ts`** and **`.../test/**/*.test.tsx`** — shared harness tests (e.g. `test/state`, `test/runtime`).

**Why:** those directories were previously omitted, so new suites never ran in CI. **`packages/app-core/test/**/*.e2e.test.ts(x)`** is excluded from this job so e2e stays on **`vitest.e2e.config.ts`**. **`vitest.unit.config.ts`** still omits **`packages/app-core/test/app/**`** (heavy renderer harness) from the coverage-focused unit pass—**why:** those are run in targeted app workspaces or separate jobs.

---

## Code Style

### TypeScript Guidelines

- **Strict mode** — Always use strict TypeScript
- **Avoid `any`** — Use proper types or `unknown`
- **ESM** — Use ES modules (`import`/`export`)
- **Async/await** — Prefer over raw promises

### Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| Files | kebab-case | `my-feature.ts` |
| Classes | PascalCase | `MyService` |
| Functions | camelCase | `processMessage` |
| Constants | UPPER_SNAKE | `MAX_RETRIES` |
| Actions | UPPER_SNAKE | `RESTART_AGENT` |
| Types/Interfaces | PascalCase | `PluginConfig` |

### Product vs Code Naming

- **Milady** — Product name, headings, docs
- **milady** — CLI command, package name, paths, config keys

### Formatting

The project uses **Biome** for formatting and linting:

```bash
# Check formatting and lint
bun run check

# Fix formatting issues
bun run format:fix

# Fix lint issues
bun run lint:fix
```

### File Size

Aim to keep files under **~500 lines**. Split when it improves:
- Clarity
- Testability
- Reusability

### Comments

```typescript
// ✅ Explain WHY, not WHAT
// Rate limit to avoid API throttling during batch operations
const BATCH_DELAY_MS = 100;

// ❌ Don't explain obvious code
// Increment counter by 1
counter++;
```

### Error Handling

```typescript
// ✅ Specific error types with context
throw new Error(`Failed to load plugin "${name}": ${err.message}`);

// ✅ Graceful degradation
try {
  await riskyOperation();
} catch (err) {
  runtime.logger?.warn({ err, context }, "Operation failed, using fallback");
  return fallbackValue;
}

// ❌ Silent swallowing
try {
  await something();
} catch {}
```

---

## Pull Request Process

### Branch Strategy

| Branch | Purpose | Publishes to |
|--------|---------|-------------|
| `develop` | Active development, PRs merge here | Alpha releases |
| `main` | Stable releases | Beta releases |
| GitHub Releases | Tagged versions | Production (npm, PyPI, Snap, APT, Homebrew) |
| `feature/*` | New features | — |
| `fix/*` | Bug fixes | — |

### Creating a PR

1. **Fork and clone** (or branch from develop)
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/my-feature
   ```

2. **Make changes** with meaningful commits
   ```bash
   git add .
   git commit -m "feat: add new action for X"
   ```

3. **Run checks before pushing**
   ```bash
   bun run check
   bun run test
   ```

4. **Push and create PR**
   ```bash
   git push origin feature/my-feature
   # Then open PR on GitHub
   ```

### Commit Message Format

Use conventional commits:

```
<type>: <description>

[optional body]

[optional footer]
```

**Types:**
- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation
- `refactor:` — Code refactoring
- `test:` — Test additions/changes
- `chore:` — Build, deps, configs

**Examples:**
```
feat: add voice message support to telegram connector

fix: prevent crash when config file is missing

docs: add plugin development guide

refactor: extract session key logic to provider

chore: update @elizaos/core to 2.0.0-alpha.4
```

### PR Checklist

Before submitting:

- [ ] Code builds without errors (`bun run build`)
- [ ] Tests pass (`bun run test`)
- [ ] Linting passes (`bun run check`)
- [ ] New code has tests (if applicable)
- [ ] Documentation updated (if applicable)
- [ ] Commit messages follow conventions
- [ ] PR description explains the change

### Code Review

Milady is an **agents-only codebase** — every PR is reviewed and merged by AI agents, not human maintainers. Humans contribute primarily as QA testers and bug reporters. Claude Code Review is enabled for automated feedback on:

- **Correctness** — Does it work?
- **Design** — Is the approach sound?
- **Style** — Does it follow conventions?
- **Tests** — Is it adequately tested?
- **Docs** — Is it documented?

---

## Community

### Discord

Join the community Discord for help, discussions, and announcements:

**[discord.gg/milady](https://discord.gg/milady)**

### GitHub

- **Issues** — Bug reports, feature requests
- **Discussions** — Questions, ideas, RFC
- **PRs** — Code contributions

### Reporting Issues

When filing an issue:

1. **Check existing issues** — Avoid duplicates
2. **Use templates** — Fill out the provided template
3. **Include reproduction** — Steps to reproduce
4. **Share logs** — Relevant error output
5. **Environment** — OS, Node version, Milady version

```markdown
## Bug Report

**Describe the bug:**
Brief description

**To reproduce:**
1. Run `milady start`
2. Send message "..."
3. Error occurs

**Expected behavior:**
What should happen

**Environment:**
- OS: macOS 14.2
- Node: 22.12.0
- Milady: 2.0.0-alpha.8

**Logs:**
```
[error output here]
```
```

---

## Getting Help

- **Discord** — Fastest response for questions
- **GitHub Issues** — Bug reports and features
- **Documentation** — Check `/docs` first
- **AGENTS.md** — Repository-specific guidelines

---

## Next Steps

- [Plugin Development Guide](/plugins/development) — Build plugins
- [Skills Documentation](/plugins/skills) — Create skills
- [Local Plugin Development](/plugins/local-plugins) — Develop locally
- Browse the codebase: start with `packages/agent/src/runtime/eliza.ts`
