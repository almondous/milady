---
title: "Twitch Streaming Plugin"
sidebarTitle: "Twitch"
description: "Twitch streaming plugin for Milady — go live on Twitch with your agent via RTMP."
---

The Twitch Streaming plugin enables Milady agents to broadcast live to Twitch using RTMP.

**Package:** `@elizaos/plugin-twitch-streaming`

## Overview

This plugin provides a streaming destination for Twitch. When configured, it appears as an option in the Stream tab's destination selector. The plugin handles RTMP URL construction and stream key management for Twitch ingest servers.

## Configuration

Configure in the `streaming` section of `milady.json`:

```json
{
  "streaming": {
    "twitch": {
      "streamKey": "live_xxxxxxxxxx",
      "enabled": true
    }
  }
}
```

## Auto-Enable

The plugin auto-enables when `streaming.twitch.streamKey` is set or `streaming.twitch.enabled` is `true` in `milady.json`.

## Requirements

- FFmpeg installed on the host system (see [Stream docs](/dashboard/stream#ffmpeg-requirement))
- A Twitch account with a stream key (found in your Twitch Creator Dashboard under Settings > Stream)

## Related

- [Stream Dashboard](/dashboard/stream) — Go live and manage overlays
- [Twitch Connector](/plugin-registry/platform/twitch) — Chat and event integration (separate from streaming)
