---
title: "X (Twitter) Streaming Plugin"
sidebarTitle: "X (Twitter)"
description: "X streaming plugin for Milady — stream live to X (Twitter) Spaces or broadcasts via RTMP."
---

The X Streaming plugin enables Milady agents to broadcast live to X (formerly Twitter) using RTMP.

**Package:** `@elizaos/plugin-x-streaming`

## Overview

This plugin provides a streaming destination for X. When configured, it appears as an option in the Stream tab's destination selector.

## Configuration

Configure in the `streaming` section of `milady.json`:

```json
{
  "streaming": {
    "x": {
      "streamKey": "your-stream-key",
      "rtmpUrl": "rtmp://x.com/live"
    }
  }
}
```

## Auto-Enable

The plugin auto-enables when both `streaming.x.streamKey` and `streaming.x.rtmpUrl` are set in `milady.json`.

## Requirements

- FFmpeg installed on the host system (see [Stream docs](/dashboard/stream#ffmpeg-requirement))
- An X (Twitter) account with live streaming capability

## Related

- [Stream Dashboard](/dashboard/stream) — Go live and manage overlays
- [Twitter Connector](/plugin-registry/platform/twitter) — Tweet and DM integration (separate from streaming)
