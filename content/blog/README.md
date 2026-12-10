# ToolHQ blog

Tools / finance / writing posts. Edit Markdown here, then rebuild:

```bash
node build-site.mjs
```

Chat room posts belong in `content/y-chat-blog/` → `/y-chat/blog/`.

## Frontmatter

```yaml
---
title: Post title
description: Meta description
date: YYYY-MM-DD
slug: url-slug
topic: tools
tags: [sip, finance, india]
ctaHref: /sip-calculator/
ctaLabel: Open free SIP calculator
---
```

Allowed `topic` values: `tools`, `finance`, `writing`, `seo`, `developer`, `pdf`.

Output: `/blog/<slug>/`.
