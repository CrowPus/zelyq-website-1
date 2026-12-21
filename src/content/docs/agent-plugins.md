---
title: Agent plugins
description: Add tools the agent can call, written by you and loaded from a folder on the server.
---

An agent plugin gives the agent a new tool, such as looking something up in a system of yours. For ready-made pipeline steps, see [Pipeline plugins](/docs/pipeline-plugins). To connect an existing tool server, see [MCP servers](/docs/mcp-servers).

## The tools that come with Zelyq

The source has a `plugins/` folder with extra tools for GitHub, Stripe, Supabase, Figma, Vercel, Netlify, Cloudflare, Sentry and more. They are off until you point Zelyq at the folder and restart the agent:

```bash title=".env"
ZELYQ_PLUGIN_DIR=./plugins
```

## Write one

Make a folder for your plugins and install `zod` in it once:

```bash
mkdir my-plugins && cd my-plugins
npm init -y && npm install zod
```

Every `.mjs` file directly in the folder is loaded when the agent starts. Each exports a list of tools:

```js title="my-plugins/word-count.mjs"
import { z } from "zod";

export default [
  {
    name: "word_count",
    description:
      "Counts words in a project file. Use this instead of reading " +
      "the whole file when only a count is needed.",
    schema: z.object({ path: z.string() }),
    async run(context, input) {
      const file = await context.runtime.readFile(context.projectId, input.path);
      const words = file.content.trim().split(/\s+/).filter(Boolean).length;
      return { output: `${words} words` };
    },
  },
];
```

Write the `description` for the model: what the tool does and when to use it. `schema` must be a real zod schema.

### What a tool is given

| `context` | What it is |
| --- | --- |
| `projectId` | The app this turn works on |
| `runtime` | Files, commands, previews and snapshots of the app: `readFile`, `writeFile`, `listFiles`, `exec` and more. The same object built-in tools get |
| `signal` | Tells you the person pressed stop. Check it in anything slow |
| `onFileChanged(path)` | Call it after writing a file, so the page refreshes |
| `log(message)` | Shows progress |

### When it loads

- A file that fails to load, or a tool missing a field, is noted in the agent's log and skipped. The rest still load.
- A tool with the name of a built-in one is skipped. Plugins add tools and never replace them.
- Adding or changing a plugin takes a restart of the agent.

## Use one

The agent calls a tool when it helps. To suggest one, pick it from the `/` menu. The agent is asked to use it and can still decide otherwise.

## Trust

A plugin is code that runs in the agent's process, with the same reach as Zelyq's own tools. That is why adding one takes access to the server and a restart: it cannot be done from the settings pages, from an app's files or over the network. Load only code you have read.
