---
title: GitHub Connector
sidebarTitle: GitHub
description: Connect your agent to GitHub using the @elizaos/plugin-github package.
---

Connect your agent to GitHub for repository management, issue tracking, and pull request workflows.

## Overview

The GitHub connector is an elizaOS plugin that bridges your agent to the GitHub API. It supports repository management, issue tracking, pull request creation and review, and code search. This connector is available from the plugin registry.

## Package Info

| Field | Value |
|-------|-------|
| Package | `@elizaos/plugin-github` |
| Config key | `connectors.github` |
| Install | `milady plugins install github` |

## Setup Requirements

- GitHub API token (personal access token or fine-grained token)

## Configuration

```json
{
  "connectors": {
    "github": {
      "enabled": true
    }
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GITHUB_API_TOKEN` | Personal access token or fine-grained token | yes |
| `GITHUB_OWNER` | Default repository owner | no |
| `GITHUB_REPO` | Default repository name | no |
| `GITHUB_BRANCH` | Default branch name (defaults to `main`) | no |
| `GITHUB_WEBHOOK_SECRET` | Secret for validating webhook payloads | no |
| `GITHUB_APP_ID` | GitHub App ID for app-based authentication | no |
| `GITHUB_APP_PRIVATE_KEY` | GitHub App private key | no |
| `GITHUB_INSTALLATION_ID` | GitHub App installation ID | no |

## Features

- Repository management
- Issue tracking and creation
- Pull request workflows (create, review, merge)
- Code search and file access

## Related

- [Connectors overview](/guides/connectors#github)
