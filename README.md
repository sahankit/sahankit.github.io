# sahankit.github.io — Tools hub

Free calculators and writing tools at **https://thetoolhq.com/**

- **Y-Chat:** https://thetoolhq.com/y-chat/ — static UI lives in this repo under `y-chat/`
- **Y-Chat blog:** https://thetoolhq.com/y-chat/blog/ — Markdown in `content/y-chat-blog/`
- **ToolHQ blog:** https://thetoolhq.com/blog/ — Markdown in `content/blog/`
- **AdSense:** `ads.txt`, `/assets/ads.json`, Auto ads via `/assets/ads.js`

## Y-Chat UI

Edit files in `y-chat/` (same as the old `y-chat` repo `public/`). The WebSocket relay stays on Cloud Run; `y-chat/config.json` points at it.

## Regenerate HTML pages

```bash
node build-site.mjs
```

Edit `build-site.mjs` to add tools (or `content/blog/*.md` / `content/y-chat-blog/*.md` for posts), then run and push to `main`.
