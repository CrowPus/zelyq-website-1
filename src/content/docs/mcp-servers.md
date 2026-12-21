---
title: MCP servers
description: Give Zelyq's own agent the tools another application exposes over the Model Context Protocol.
---

This connects tools **to** Zelyq's agent. To let your own AI tool work **inside** Zelyq, see [Outside agents](/docs/agents).

On a self-hosted server, an administrator lists the servers in a file with the same shape other MCP clients use:

```json title="data/mcp.json"
{
  "mcpServers": {
    "files": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/srv/data"]
    },
    "github": {
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": { "Authorization": "Bearer <your GitHub token>" }
    }
  }
}
```

Then point Zelyq at it and restart the agent:

```bash title=".env"
ZELYQ_MCP_CONFIG=./data/mcp.json
```

- A server can be a local program (`command`) or an address (`url`).
- `"disabled": true` skips an entry.
- A tool's name starts with its server's, such as `github__list_issues`, so it can never replace a built-in one.
- What a server returns is treated as untrusted data.
- A server that is down costs its tools. The agent still starts.

> [!WARNING]
> An MCP server is shared by every app on this Zelyq and does not know about app boundaries. A file server pointed at `workspace/` would let the agent of one app read and change all the others. A server with a token reaches whatever the token reaches.

The file is read once, when the agent starts. It cannot be set from the settings pages or from an app's own files, so a cloned repository can never choose the agent's tools.
