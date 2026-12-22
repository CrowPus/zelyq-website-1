---
title: Docs in your AI tool
description: Let Claude, Cursor, VS Code or another AI tool answer from these docs, through the docs MCP server, llms.txt or a page as Markdown.
---

These docs are written for people and for AI tools alike. Give your tool one of the ways below and it answers from the docs instead of guessing.

| Way | Best for |
| --- | --- |
| [The docs MCP server](#the-docs-mcp-server) | Tools that connect to MCP servers: Claude Code, Cursor, VS Code, Gemini CLI, Claude |
| [llms.txt](#llmstxt) | Any tool that can open a web address |
| [One page as Markdown](#one-page-as-markdown) | Pasting one page into a chat |

> [!NOTE]
> This page is about reading the docs. To let your AI tool work on your apps inside Zelyq, create an [outside agent](/docs/agents).

## The docs MCP server

The address is `https://zelyq.dev/mcp`. It is public and read-only: no account and no key.

:::tabs
@tab Claude Code
```bash
claude mcp add --transport http zelyq-docs https://zelyq.dev/mcp
```

@tab Cursor
```json title=".cursor/mcp.json"
{
  "mcpServers": {
    "zelyq-docs": { "url": "https://zelyq.dev/mcp" }
  }
}
```

@tab VS Code
```json title=".vscode/mcp.json"
{
  "servers": {
    "zelyq-docs": { "type": "http", "url": "https://zelyq.dev/mcp" }
  }
}
```

@tab Gemini CLI
```json title="~/.gemini/settings.json"
{
  "mcpServers": {
    "zelyq-docs": { "httpUrl": "https://zelyq.dev/mcp" }
  }
}
```

@tab Claude
In Claude, open **Settings → Connectors**, choose **Add custom connector**, and give it the address `https://zelyq.dev/mcp`.

@tab Other
Any client that speaks MCP over HTTP:

```text
URL:  https://zelyq.dev/mcp
```
:::

Then ask your tool something, such as "How do I roll back a deploy in Zelyq?". It searches the docs, reads the page and answers with its address.

### What it offers

| Tool | What it does |
| --- | --- |
| `search_docs` | Searches every page and heading. Give it a question or a few words |
| `read_doc` | Returns a page as Markdown. Give it the page's name or address, such as `vault` or `/docs/vault#add-a-secret`. With a heading, only that part |
| `list_docs` | Lists every page, by section |

## llms.txt

[zelyq.dev/llms.txt](https://zelyq.dev/llms.txt) lists every page with one line about it, in the format described at [llmstxt.org](https://llmstxt.org). Each line links to the page as Markdown. Tell your tool:

```text
Read https://zelyq.dev/llms.txt, then answer from the Zelyq docs.
```

## One page as Markdown

Every page has **Copy page** at the top. Its menu also opens the page as Markdown, or asks Claude or ChatGPT about it.

A page's Markdown is at its own address with `md/` and `.md` added: `/docs/vault` is `/docs/md/vault.md`.
