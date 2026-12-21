---
title: Configuration
description: Every environment variable, its default and what it does.
---

Everything can be set with environment variables. Put them in `.env` in Zelyq's folder, or set them however your platform prefers. A real environment variable wins over the file. Values are read when a process starts, so restart both the server and the agent after a change.

## Which value wins

```text
environment  >  server settings  >  built-in default
```

Most of these can also be set in [server settings](/docs/server-settings). A value from the environment cannot be changed there: the field shows the variable's name.

**API keys are the exception.** They are kept in settings or in Vault. A key found in the environment is copied into settings the first time Zelyq starts, and not read again.

## Examples

:::tabs
@tab On a laptop
```bash title=".env"
ZELYQ_RUNTIME=local
DATABASE_URL=file:./data/zelyq.db
```

@tab On a server
```bash title=".env"
NODE_ENV=production
ZELYQ_SERVER_HOST=127.0.0.1
ZELYQ_TRUST_PROXY=true
ZELYQ_PUBLIC_URL=https://zelyq.example.com
ZELYQ_CORS_ORIGIN=https://zelyq.example.com
ZELYQ_PREVIEW_DOMAIN=example-previews.com
ZELYQ_RUNTIME=container
ZELYQ_ALLOW_REGISTRATION=false
DATABASE_URL=postgres://…
```

@tab With a local model
```bash title=".env"
ZELYQ_PROVIDER=custom
ZELYQ_MODEL_BASE_URL=http://localhost:11434/v1
ZELYQ_MODEL=qwen3-coder:30b
```
:::

## Addresses and ports

| Variable | Default | What it does |
| --- | --- | --- |
| `NODE_ENV` | `development` | `production` makes the server serve the built pages and write JSON logs |
| `LOG_LEVEL` | `info` | From `trace` to `silent` |
| `ZELYQ_PUBLIC_URL` | none | The address people open Zelyq at. Used in webhooks, links and sign-in callbacks |
| `ZELYQ_CORS_ORIGIN` | `http://localhost:5173` | Origins allowed to call the API, separated by commas |
| `ZELYQ_TRUST_PROXY` | off | Believe `X-Forwarded-*`. `true` for one proxy, a number of hops, or a list of addresses. See [HTTPS](/docs/https) |
| `ZELYQ_SERVER_HOST` | `127.0.0.1` | Where the server listens. `0.0.0.0` for every address |
| `ZELYQ_SERVER_PORT` | `8787` | |
| `ZELYQ_AGENT_HOST` | `127.0.0.1` | Where the agent listens |
| `ZELYQ_AGENT_PORT` | `8788` | |
| `ZELYQ_AGENT_URL` | `http://127.0.0.1:8788` | How the server reaches the agent |
| `ZELYQ_SERVER_INTERNAL_URL` | `http://127.0.0.1:8787` | How the agent and previews reach the server |
| `ZELYQ_WEB_HOST` | `127.0.0.1` | Where the development web server listens |
| `ZELYQ_SHUTDOWN_DRAIN_SECONDS` | `0` | How long running pipelines may finish when the server is stopped |

## Secrets and sign-in

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_SECRET_KEY` | generated | 32 bytes, as base64 or 64 hex characters. Encrypts every stored secret |
| `ZELYQ_SECRET_KEY_FILE` | `data/secret.key` | Where the generated key is kept |
| `ZELYQ_ALLOW_REGISTRATION` | `true` | Whether people may sign themselves up. The first account always may |
| `ZELYQ_SESSION_TTL_DAYS` | `30` | How long a sign-in lasts |
| `ZELYQ_OIDC_ISSUER`, `_CLIENT_ID`, `_CLIENT_SECRET`, `_REDIRECT_URI` | none | [Single sign-on](/docs/single-sign-on). All four or none |
| `ZELYQ_ACCOUNTS_URL`, `ZELYQ_ACCOUNTS_NAME`, `ZELYQ_LOCAL_SIGNIN` | none | [Managed mode](/docs/managed-mode) |

## Model

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_PROVIDER` | `anthropic` | `anthropic`, `google`, `openai`, `deepseek`, `mistral`, `xai`, `groq`, `openrouter` or `custom` |
| `ZELYQ_MODEL` | the provider's | The model's name. Required for `custom` |
| `ZELYQ_MODEL_BASE_URL` | the provider's | Another endpoint for a provider that speaks the OpenAI format. Required for `custom` |
| `ZELYQ_MODEL_API_KEY` | none | The key of a `custom` endpoint, if it needs one |
| `ZELYQ_EFFORT` | `high` | `low`, `medium`, `high`, `xhigh` or `max` |
| `ZELYQ_SHARE_SERVER_KEYS` | `false` | `true` lets every team use the server's keys, at your cost |
| `ZELYQ_MAX_TURN_ITERATIONS` | `200` | Model calls in one turn before the agent stops and asks to go on |
| `ZELYQ_LONG_CHAT_TOKENS` | `120000` | Past this many tokens read per step, a reply suggests a new chat. `0` turns it off |
| `ZELYQ_CACHE_TTL` | `auto` | How long Anthropic keeps a cached prompt: `auto`, `5m` or `1h` |

The keys copied into settings at the first start are `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` (or `GOOGLE_API_KEY`), `OPENAI_API_KEY`, `DEEPSEEK_API_KEY`, `MISTRAL_API_KEY`, `XAI_API_KEY`, `GROQ_API_KEY` and `OPENROUTER_API_KEY`. A Claude key tied to one workspace also needs `ANTHROPIC_WORKSPACE_ID`.

## Data and files

| Variable | Default | What it does |
| --- | --- | --- |
| `DATABASE_URL` | `file:./data/zelyq.db` | A SQLite file, `libsql://…` or `postgres://…` |
| `ZELYQ_WORKSPACE_DIR` | `./workspace` | The apps' files |
| `ZELYQ_ATTACHMENTS_DIR` | `data/attachments` | Files attached to messages |
| `ZELYQ_IMAGE_ASSETS_DIR` | `data/images` | Generated images |
| `ZELYQ_VIDEO_ASSETS_DIR` | `data/videos` | Generated videos |
| `ZELYQ_PIPELINES_DIR` | `data/pipelines` | Pipeline artifacts and local run folders |
| `ZELYQ_TEAM_SKILLS_DIR` | `data/team-skills` | Skills teams installed |
| `ZELYQ_SKILLS_UPLOAD_DIR` | `data/skills` | Skills uploaded in settings |
| `ZELYQ_TEMPLATES_DIR` | `templates` | The stacks new apps start from |
| `ZELYQ_WEB_DIR` | `apps/web/dist` in production | The built pages |
| `ZELYQ_KEEP_UNDO_POINTS` | `30` | Undo points kept per app. `0` keeps all |
| `ZELYQ_CLEAN_IDLE_AFTER_DAYS` | `14` | Days before an unused app's installed packages are cleared |

The server and the agent must see the same workspace and skills folders.

To let unused apps sleep in a bucket, see [Storage](/docs/storage).

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_STORAGE` | `off` | `off`, `s3` or `folder` |
| `ZELYQ_STORAGE_ENDPOINT`, `_REGION`, `_BUCKET` | none | The bucket |
| `ZELYQ_STORAGE_ACCESS_KEY_ID`, `_SECRET_ACCESS_KEY` | none | Its key |
| `ZELYQ_STORAGE_PREFIX` | `zelyq` | The folder inside the bucket |
| `ZELYQ_STORAGE_PATH_STYLE` | `false` | `true` for MinIO and most stores you run yourself |
| `ZELYQ_STORAGE_FOLDER` | none | The folder, with `ZELYQ_STORAGE=folder` |
| `ZELYQ_SLEEP_IDLE_APPS_AFTER_DAYS` | `7` | Days before an unused app sleeps. `0` for never |
| `ZELYQ_SLEEP_IDLE_MEDIA_AFTER_DAYS` | `7` | The same for images and videos |

## Isolation

[Isolation](/docs/isolation) explains how to choose.

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_RUNTIME` | `local` | `local`, `container` or `remote` |
| `ZELYQ_CONTAINER_ENGINE` | `docker` | `podman` works too |
| `ZELYQ_CONTAINER_IMAGE` | built on first use | The image commands run in. Yours must contain git |
| `ZELYQ_CONTAINER_MEMORY` | `2g` | Memory per app |
| `ZELYQ_CONTAINER_CPUS` | `2` | Processors per app |
| `ZELYQ_CONTAINER_BLOCK_METADATA` | `true` | Blocks the cloud provider's metadata address |
| `ZELYQ_CONTAINER_EGRESS_ALLOWLIST` | none | Hosts containers may reach. Empty means no limit |
| `ZELYQ_CONTAINER_RUNTIME` | Docker's | `runsc` for gVisor |
| `ZELYQ_STRICT_SANDBOX` | off | [Strict sandbox](/docs/strict-sandbox). Always on in managed mode |
| `ZELYQ_SANDBOX_DNS` | `1.1.1.1,8.8.8.8` | Name servers for gVisor containers |
| `ZELYQ_RUNTIME_URL`, `ZELYQ_RUNTIME_TOKEN` | none | The host, with `ZELYQ_RUNTIME=remote` |
| `ZELYQ_EXEC_TIMEOUT_MS` | `120000` | The longest one command may take |

## Previews

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_PREVIEW_DOMAIN` | none | Serve previews by name under this domain. See [Preview domains](/docs/preview-domains) |
| `ZELYQ_PREVIEW_HOST` | `127.0.0.1` | Anything else makes previews listen on every address |
| `ZELYQ_PREVIEW_PORT_MIN`, `_MAX` | `4300`, `4399` | The range of ports, one per preview |
| `ZELYQ_PREVIEW_URL_TEMPLATE` | none | The older way behind a proxy: `https://p{port}.preview.example.com` |
| `ZELYQ_PREVIEW_IDLE_MINUTES` | `0` | Stop a preview nobody uses after this long. A visit starts it again. Needs a preview domain. `0` for never |
| `ZELYQ_PREVIEW_DATABASE_MEMORY` | `256m` | Memory for an app's own PostgreSQL |
| `ZELYQ_PREVIEWS_SURVIVE_RESTART` | `false` | `true` keeps previews running while Zelyq restarts |

## Pipelines

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_PIPELINE_LOCAL_RUNNER` | `container` | Where `runs-on: local` runs: `container`, `host` or `off` |
| `ZELYQ_PIPELINE_LOCAL_IMAGE` | `node:22-bookworm` | The image local runs start from |
| `ZELYQ_PIPELINE_LOCAL_CONCURRENCY` | `0` | Local runs at once. `0` decides from the server's size |
| `ZELYQ_PIPELINE_ANDROID_IMAGE` | built on first use | The image for Android builds |
| `ZELYQ_PIPELINE_ANDROID_MEMORY` | `8g` | Memory for an Android build |
| `ZELYQ_PIPELINE_KEEP_RUNS` | `100` | Finished runs kept per pipeline |
| `ZELYQ_PIPELINE_KEEP_ARTIFACTS_DAYS` | `30` | Days artifacts are kept |
| `ZELYQ_PIPELINE_REPO_CHECK` | on | Also asks the repository for new commits, for servers a webhook cannot reach |
| `ZELYQ_PLUGIN_REGISTRY` | `true` | Offer Zelyq's signed pipeline plugins |
| `ZELYQ_PLUGIN_REGISTRY_URL`, `_KEYS` | Zelyq's | Another registry and its signing keys |

## Images, video and voice

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_IMAGE_GENERATION_PROVIDER` | `openai` | `openai`, `google` or `xai` |
| `ZELYQ_IMAGE_API_KEY`, `ZELYQ_IMAGE_MODEL` | none, `gpt-image-2` | OpenAI |
| `ZELYQ_IMAGE_GOOGLE_API_KEY`, `_MODEL` | none, `gemini-3.1-flash-image` | Google |
| `ZELYQ_IMAGE_XAI_API_KEY`, `_MODEL` | none, `grok-imagine-image-2.0` | xAI |
| `ZELYQ_IMAGE_HOURLY_LIMIT` | `30` | Images one person may ask for in an hour |
| `ZELYQ_IMAGE_SESSION_LIMIT` | `6` | Images the agent may make in one conversation |
| `ZELYQ_VIDEO_GENERATION_PROVIDER` | `google` | `google` or `xai` |
| `ZELYQ_VIDEO_GOOGLE_API_KEY`, `_MODEL` | none, `veo-3.1-generate-preview` | Google |
| `ZELYQ_VIDEO_XAI_API_KEY`, `_MODEL` | none, `grok-imagine-video-1.5` | xAI |
| `ZELYQ_VIDEO_HOURLY_LIMIT` | `5` | Clips one person may ask for in an hour |
| `ZELYQ_VIDEO_SESSION_LIMIT` | `2` | Clips the agent may make in one conversation |
| `ZELYQ_VIDEO_CONCURRENCY` | `2` | Clips being made at once, from 1 to 10 |
| `ZELYQ_IMAGE_PROVIDER` | `openverse` | Where the agent looks for stock photos: `openverse`, `unsplash` or `pexels` |
| `ZELYQ_IMAGE_PROVIDER_KEY` | none | The key for Unsplash or Pexels |
| `ZELYQ_SPEECH_PROVIDER`, `ZELYQ_SPEECH_MODEL` | `openai`, `whisper-1` | Voice input |

## The agent's extras

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_PLUGIN_DIR` | none | A folder of [agent plugins](/docs/agent-plugins) |
| `ZELYQ_MCP_CONFIG` | none | A file of [MCP servers](/docs/mcp-servers) |
| `ZELYQ_SKILLS_DIR` | none | A folder of [skills](/docs/skills) |
| `ZELYQ_DESIGN_REFS_DIR` | none | Your own design references for Architect Mode, one folder each with a `DESIGN.md` |
| `ZELYQ_AI_PROVIDERS_DIR` | none | Your own notes on using an AI provider in apps, one folder each with a `PROVIDER.md` |
| `ZELYQ_CLONE_ENABLED` | `true` | `false` switches `/clone` off |
| `ZELYQ_FIGMA_ENABLED` | `true` | `false` switches `/figma` off |

## Email and Ops

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_MAIL_HOST`, `ZELYQ_MAIL_PORT` | none, `587` | The mail server |
| `ZELYQ_MAIL_SECURITY` | `starttls` | `starttls`, `tls` or `none` |
| `ZELYQ_MAIL_USERNAME`, `ZELYQ_MAIL_PASSWORD` | none | Its sign-in |
| `ZELYQ_MAIL_FROM` | none | The sender people see |
| `ZELYQ_EMAIL_SIGN_IN_LINKS` | `false` | Password resets and email invitations. Turn on when people can reach `ZELYQ_PUBLIC_URL` |
| `ZELYQ_OPS_PROVIDER`, `ZELYQ_OPS_MODEL` | the agent's | Who [Ops](/docs/ops) thinks with: `google`, `anthropic` or `openai` |
| `ZELYQ_OPS_VOICE_MODEL`, `ZELYQ_OPS_VOICE` | Gemini Live | Talking to Ops aloud |

## Integrations

| Service | Variables |
| --- | --- |
| GitHub | `ZELYQ_GITHUB_APP_…` or `ZELYQ_GITHUB_OAUTH_…`. See [GitHub](/docs/github#set-it-up-on-your-own-server) |
| Figma | `ZELYQ_FIGMA_CLIENT_ID`, `_CLIENT_SECRET`, `_REDIRECT_URL`. See [Figma](/docs/figma#on-your-own-server) |
| Supabase | `ZELYQ_SUPABASE_OAUTH_CLIENT_ID`, `_CLIENT_SECRET`, `_REDIRECT_URL`. See [Supabase](/docs/supabase#on-your-own-server) |
| Others | `ZELYQ_<SERVICE>_CLIENT_ID`, `_CLIENT_SECRET`. See [Connected services](/docs/connected-services) |

## Activity and events

| Variable | Default | What it does |
| --- | --- | --- |
| `ZELYQ_PRODUCT_EVENTS` | `on` | What people do, kept on this server for its administrators. `off` records nothing |
| `ZELYQ_PRODUCT_EVENTS_MONTHS` | `13` | How long it is kept |
| `ZELYQ_EVENTS_URL`, `ZELYQ_EVENTS_SECRET` | none | Send [events](/docs/admin-api#events-events) to a system of yours |
| `ZELYQ_SHOW_GITHUB_STAR` | `true` | The Star and Feedback buttons in the top bar |
