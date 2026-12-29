# n8n-nodes-magi2 — Magi 2 API Node for n8n

[![Powered by MuAPI](https://img.shields.io/badge/Powered%20by-MuAPI-6366f1?style=flat-square)](https://muapi.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Magi 2 is live on [MuAPI](https://muapi.ai/magi-2): 540p, 720p or 1080p video with generated audio, 4-30 second clips, at $0.03 / $0.06 / $0.08 per second at 540p / 720p / 1080p. [Magi 2 Spicy](https://muapi.ai/magi-spicy): $0.0375 / $0.075 / $0.10.

n8n community node for the **Magi 2 API** via [MuAPI](https://muapi.ai/magi-2). Create a key at [muapi.ai/access-keys](https://muapi.ai/access-keys).

## Operations

| Category | Endpoint | Inputs |
| --- | --- | --- |
| Text to Video | `magi-2-text-to-video` | prompt |
| Image to Video | `magi-2-image-to-video` | prompt, image URL |
| Reference to Video | `magi-2-reference-to-video` | prompt, reference URLs |
| Text to Video | `magi-2-spicy-text-to-video` | prompt |
| Image to Video | `magi-2-spicy-image-to-video` | prompt, image URL |
| Reference to Video | `magi-2-spicy-reference-to-video` | prompt, reference URLs |

Every operation has a **Resolution** option (default 1080p). Spicy models use relaxed moderation. Sexual content involving minors is never allowed, and neither is sexual content depicting a real person without their consent. The [Muapi terms](https://muapi.ai/terms) apply to every request.

For 60+ other MuAPI models use [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi).

## Installation

Build from source (not yet published to npm):

```bash
git clone https://github.com/Anil-matcha/n8n-nodes-magi2.git
cd n8n-nodes-magi2
npm install && npm run build
```

Add a **Magi 2 API** credential with your MuAPI key (sent as `x-api-key`).

## Related projects

- [Magi 2 on MuAPI](https://muapi.ai/magi-2) — API page
- [Magi-Spicy-API](https://github.com/Anil-matcha/Magi-Spicy-API) — Magi 2 Spicy examples ([page](https://muapi.ai/magi-spicy)).
- [Magi-2-API](https://github.com/Anil-matcha/Magi-2-API) — API guide with cURL, Python and JavaScript
- [magi-2-mcp](https://github.com/Anil-matcha/magi-2-mcp) — MCP server
- [magi-2-comfyui](https://github.com/Anil-matcha/magi-2-comfyui) — ComfyUI nodes
- [n8n-nodes-magi2](https://github.com/Anil-matcha/n8n-nodes-magi2) — n8n node
- [Magi 2.5 on MuAPI](https://muapi.ai/magi-2.5) — newer model, with [Magi-2.5-API](https://github.com/Anil-matcha/Magi-2.5-API)
- [MuAPI video generation guide](https://muapi.ai/docs/video-generation) — shared async workflow
- [MuAPI API keys](https://muapi.ai/access-keys) — create a key
- [awesome-ai-video-models](https://github.com/Anil-matcha/awesome-ai-video-models) — video model hub

<sub>Keywords: Magi 2 n8n, Magi 2 API, Magi 2 automation, n8n AI video.</sub>

> ⚠️ Output must comply with MuAPI's and the underlying provider's terms and applicable law.

## License

MIT. See [LICENSE](LICENSE).
