# Y-Chat blog (chat rooms)

Chat-only posts. Edit a Markdown file here, then rebuild:

```bash
node build-site.mjs
```

## Frontmatter

```yaml
---
title: Post title
description: Meta description
date: YYYY-MM-DD
slug: url-slug
topic: chat
tags: [chat, y-chat]
---
```

`topic` must be `chat`. Output: `/y-chat/blog/<slug>/`.

Old `/blog/<slug>/` URLs redirect here.
