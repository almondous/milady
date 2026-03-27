---
title: "GitHub Plugin"
sidebarTitle: "GitHub"
description: "GitHub connector for Milady — interact with repositories, issues, and pull requests."
---

The GitHub plugin connects Milady agents to GitHub, enabling interactions with repositories, issues, pull requests, and other GitHub resources.

**Package:** `@elizaos/plugin-github`

## Installation

```bash
milady plugins install github
```

## Setup

### 1. Create a GitHub Personal Access Token

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token** (classic) or **Fine-grained token**
3. Select the scopes needed for your use case (e.g., `repo`, `issues`, `pull_requests`)
4. Copy the generated token

### 2. Configure Milady

```json
{
  "connectors": {
    "github": {
      "apiToken": "YOUR_API_TOKEN",
      "owner": "YOUR_GITHUB_OWNER",
      "repo": "YOUR_GITHUB_REPO"
    }
  }
}
```

Or via environment variables:

```bash
export GITHUB_API_TOKEN=YOUR_API_TOKEN
export GITHUB_OWNER=YOUR_GITHUB_OWNER
export GITHUB_REPO=YOUR_GITHUB_REPO
```

## Configuration

| Field | Required | Description |
|-------|----------|-------------|
| `apiToken` | Yes | GitHub personal access token |
| `owner` | No | GitHub repository owner (user or organization) |
| `repo` | No | GitHub repository name |
| `branch` | No | Default branch name (defaults to `main`) |
| `webhookSecret` | No | Secret for validating webhook payloads |
| `appId` | No | GitHub App ID for app-based authentication |
| `appPrivateKey` | No | GitHub App private key |
| `installationId` | No | GitHub App installation ID |
| `enabled` | No | Set `false` to disable (default: `true`) |

## Environment Variables

```bash
export GITHUB_API_TOKEN=YOUR_API_TOKEN
export GITHUB_OWNER=YOUR_GITHUB_OWNER
export GITHUB_REPO=YOUR_GITHUB_REPO
export GITHUB_BRANCH=main
export GITHUB_WEBHOOK_SECRET=YOUR_WEBHOOK_SECRET
# For GitHub App authentication (alternative to personal access token):
export GITHUB_APP_ID=YOUR_APP_ID
export GITHUB_APP_PRIVATE_KEY=YOUR_PRIVATE_KEY
export GITHUB_INSTALLATION_ID=YOUR_INSTALLATION_ID
```

## Related

- [Connectors Guide](/guides/connectors) — General connector documentation
