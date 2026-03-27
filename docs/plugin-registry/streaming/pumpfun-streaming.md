---
title: "Pump.fun Streaming Plugin"
sidebarTitle: "Pump.fun"
description: "Pump.fun streaming plugin for Milady — stream to Pump.fun via RTMP."
---

The Pump.fun Streaming plugin enables Milady agents to broadcast live to Pump.fun token launch streams.

**Package:** `@elizaos/plugin-pumpfun-streaming`

## Overview

This plugin provides a streaming destination for Pump.fun. When configured, it appears as an option in the Stream tab's destination selector.

## Configuration

Configure in the `streaming` section of `milady.json`:

```json
{
  "streaming": {
    "pumpfun": {
      "streamKey": "your-stream-key",
      "rtmpUrl": "rtmp://pump.fun/live"
    }
  }
}
```

## Auto-Enable

The plugin auto-enables when both `streaming.pumpfun.streamKey` and `streaming.pumpfun.rtmpUrl` are set in `milady.json`.

## Requirements

- FFmpeg installed on the host system (see [Stream docs](/dashboard/stream#ffmpeg-requirement))
- A Pump.fun account with streaming access

## Related

- [Stream Dashboard](/dashboard/stream) — Go live and manage overlays
- [Solana DeFi Plugin](/plugin-registry/defi/solana) — On-chain Solana interactions
