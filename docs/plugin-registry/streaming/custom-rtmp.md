---
title: "Custom RTMP Plugin"
sidebarTitle: "Custom RTMP"
description: "Custom RTMP streaming plugin for Milady — stream to any RTMP-compatible destination."
---

The Custom RTMP plugin enables Milady agents to broadcast to any platform that accepts RTMP input — Kick, Facebook Live, self-hosted servers, or any other RTMP-compatible destination.

**Package:** `@elizaos/plugin-custom-rtmp`

## Overview

This plugin provides a generic RTMP streaming destination. When configured, it appears as an option in the Stream tab's destination selector. Use it for any platform not covered by the dedicated Twitch or YouTube streaming plugins.

## Configuration

Configure in the `streaming` section of `milady.json`:

```json
{
  "streaming": {
    "customRtmp": {
      "rtmpUrl": "rtmp://your-ingest-server.com/live",
      "rtmpKey": "your-stream-key"
    }
  }
}
```

## Auto-Enable

The plugin auto-enables when both `streaming.customRtmp.rtmpUrl` and `streaming.customRtmp.rtmpKey` are set in `milady.json`.

## Requirements

- FFmpeg installed on the host system (see [Stream docs](/dashboard/stream#ffmpeg-requirement))
- An RTMP ingest URL and stream key from your target platform

## Related

- [Stream Dashboard](/dashboard/stream) — Go live and manage overlays
- [Twitch Streaming](/plugin-registry/streaming/twitch-streaming) — Dedicated Twitch destination
- [YouTube Streaming](/plugin-registry/streaming/youtube-streaming) — Dedicated YouTube destination
