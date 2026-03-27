---
title: "YouTube Streaming Plugin"
sidebarTitle: "YouTube"
description: "YouTube streaming plugin for Milady — go live on YouTube with your agent via RTMP."
---

The YouTube Streaming plugin enables Milady agents to broadcast live to YouTube using RTMP.

**Package:** `@elizaos/plugin-youtube-streaming`

## Overview

This plugin provides a streaming destination for YouTube Live. When configured, it appears as an option in the Stream tab's destination selector.

## Configuration

Configure in the `streaming` section of `milady.json`:

```json
{
  "streaming": {
    "youtube": {
      "streamKey": "xxxx-xxxx-xxxx-xxxx-xxxx",
      "enabled": true
    }
  }
}
```

## Auto-Enable

The plugin auto-enables when `streaming.youtube.streamKey` is set or `streaming.youtube.enabled` is `true` in `milady.json`.

## Requirements

- FFmpeg installed on the host system (see [Stream docs](/dashboard/stream#ffmpeg-requirement))
- A YouTube channel with live streaming enabled (requires account verification)
- Stream key from YouTube Studio > Go Live > Stream settings

## Related

- [Stream Dashboard](/dashboard/stream) — Go live and manage overlays
