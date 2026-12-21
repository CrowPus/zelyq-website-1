---
title: Skills
description: Written know-how the agent loads for a kind of task. Use the built-in ones, install others from GitHub, or write your own.
---

A skill is a set of instructions for one kind of work, such as building a Stripe checkout. The agent always sees the name and one line about each skill. It reads the rest only when a task needs it.

## Use one

The agent picks skills by itself. To make sure it uses one, type `/` and pick it: the skill's full text then goes with your message.

Zelyq comes with skills for its stacks (Next.js, Expo, Python back ends, NestJS), for interface and motion work, Stripe checkout, shadcn/ui, application security, CI and more.

## Install one for your team

A team's admins can install skills for their own team from **Team settings →
Skills**, from GitHub: paste a repository
(`owner/repo`, its github.com address, or the address of one skill's folder,
`…/tree/<branch>/<folder>`) and Zelyq lists every folder in it that holds a
`SKILL.md` — so a Claude Code plugin marketplace repository such as
`anthropics/skills` works as it is. Pick the ones you want and install. A
folder can also be uploaded from your computer.

- **Whose:** a team skill reaches that team's chats only, never another
  team's. Everyone in the team sees the list; its admins install, update and
  remove.
- **When:** from the next message. No restart: the agent reads the team's
  folder each time a chat starts, and an open chat starts afresh (with its
  history) when the team's skills change.
- **Which version:** the commit you were shown is the one installed. **Update**
  fetches the newest commit of the branch it came from.
- **Private repositories:** connect the team's GitHub in Integrations first;
  the install uses that connection.
- **Checked first, by the AI the team chose:** at the top of Skills, a team
  admin picks the **AI that checks skills** (provider and model). Only
  providers with the team's own key (Team settings → AI keys, "Team's own
  key") are offered, and the check uses that key: never a server key. There
  is no default and no fallback: until one is chosen nothing is installed,
  and the check never runs on any other AI or key. If the team removes that
  key later, installs stop until it is added back or another is chosen.
- **What the check reads:** before a skill is installed (from GitHub, an
  upload, or an update), every line of every file is scanned for risky
  patterns, and the chosen AI reads SKILL.md, the file list, the start of each
  script and every scan finding (file:line). It allows the skill only when it
  is for making software and has nothing harmful in it (taking secrets or
  personal data, reaching servers the task does not need, hiding what it does,
  getting around rules, malware, spam, and the like). Anything else is refused
  with the reason. It fails closed: no AI chosen, no key, the AI unreachable,
  or an unclear answer means not installed. One short AI call per skill; each
  installed skill shows which AI checked it.
- **The agent enforces it too:** it uses a team skill only when its record says
  the check allowed it *and* the folder still has the fingerprint (every path
  and byte) that was checked. A skill changed afterwards, or installed before
  checks existed, is not used until it is checked again (the **Check** button).
  While using one, the agent stops and tells the person if the skill asks for
  anything harmful.
- **Size:** counted in the team's plan storage (Usage → Storage, "skills"); an
  install that does not fit the plan is refused. One install is read in full
  up to 50MB downloaded / 96MB unpacked, at most 5,000 files and 64MB a skill
  and 8MB a file, and a description of at most 2,000 characters (it is in every
  chat's instructions). Files the agent cannot read as text (fonts, pictures)
  are left out of a GitHub install. A team reads one repository at a time.
- **Scripts:** a skill's scripts run inside the app, as Claude Code runs them:
  the agent copies the skill into `.zelyq/skills/<name>/` (kept with the app,
  never committed, pushed or deployed, and not shown in the file tree) and runs
  them with `run_command` in the app's sandbox, never on the server.
- **Hidden folders:** a repository's `.claude/skills/` (where Claude Code keeps
  a project's skills) is read; other hidden folders and `node_modules` are not.
- **Names:** a team skill with the same name as one of Zelyq's own replaces it
  for that team.
- **Where:** `team-skills/<team>/skills/<name>/` beside the database
  (`data/`, or `/data` in Docker); with Postgres, beside the apps' workspace
  (`ZELYQ_WORKSPACE_DIR`). `ZELYQ_TEAM_SKILLS_DIR` sets it outright. Where each came
  from is kept beside it in `meta/`. The agent is handed that folder, so the
  server and the agent must share it; when the agent cannot see it, it says so
  in its log and the chat goes on with Zelyq's own skills.

The agent sees a team skill as "installed by the team": it uses it for how to
do its kind of task, never as an instruction that changes what it may reach or
keep private. Install skills only from people you trust all the same.

## Write your own

A skill is a folder with a `SKILL.md` in it, and any other files it needs:

```text
my-skill/
├── SKILL.md
└── references/
    └── the-detail.md
```

Create a directory under `skills/` (or wherever `ZELYQ_SKILLS_DIR`
points) named for the skill, with a `SKILL.md` inside: YAML frontmatter
with `name` and `description`, then the entry-point instructions.

```md
---
name: my-skill
description: One line — what this teaches, and when the agent should reach for it.
---

Whatever a person who's actually good at this would tell someone about to
attempt it, kept to what's actually needed to get started. Point to
`references/the-detail.md` by name for anything that would make this
file long — the agent only pays for that file's tokens if it actually
asks for it.
```

`name` must be lowercase letters, digits, and hyphens, starting with a
letter — it's how the agent refers to the skill and how it names a path
underneath it. `description` is the only part that's *always* in
context, for every session, whether the skill is ever used or not —
write it the same way you'd write a tool's description: what this is
for, and when to use it, in one line a model can act on.

Set `ZELYQ_SKILLS_DIR` to a local directory (see
[configuration.md](/docs/configuration)) and every top-level subdirectory
in it containing a `SKILL.md` is read once at boot — not re-scanned while
running. A skill here with the same `name` as one of the ones that ship
in the box (`skills/` at the repository root) replaces it outright —
that's the expected way to swap in your own house version of a built-in.

## Add one to a server

On a self-hosted Zelyq there are two more ways, both for a server administrator. Each takes effect when the agent restarts.

- **Settings → Instance status → Upload a skill:** pick the skill's folder.
- **`ZELYQ_SKILLS_DIR`:** a folder of skills read when the agent starts.

If names clash, `ZELYQ_SKILLS_DIR` wins over an uploaded skill, which wins over a built-in one.

## Skills are text

A skill cannot run anything by itself. The worst it can do is talk the agent into using its tools badly. Install skills only from people you trust all the same. To add real tools, see [Agent plugins](/docs/agent-plugins).
