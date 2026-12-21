---
title: Outputs, services and tests
description: Pass values between steps, start a database for the run, show test results, and report to GitHub or GitLab.
---

## Passing values to later steps

A step with an `id` writes `name=value` lines to the file `$ZELYQ_OUTPUT` (`$env:ZELYQ_OUTPUT` in
PowerShell); later steps use `${{ steps.ID.outputs.NAME }}`. For a value over several lines, write
`name<<END`, the lines, then `END`.

```yaml
- id: meta
  run: echo "version=$(node -p "require('./package.json').version")" >> "$ZELYQ_OUTPUT"
- run: echo "Shipping ${{ steps.meta.outputs.version }}"
```

The run page shows a step's outputs under it, masked like the log. A step that uses an output no
earlier step wrote fails before it starts, naming it.

## Service containers

A database or cache that exists only for the run:

```yaml
services:
  postgres:
    image: postgres:16
    env: {POSTGRES_PASSWORD: test}   # vault://NAME works here too
    port: 5432
  redis: {image: redis:7, port: 6379}
stages:
  - name: Test
    steps:
      - run: npm test
        env:
          DATABASE_URL: postgres://postgres:test@${{ services.postgres.host }}:${{ services.postgres.port }}/postgres
```

- At most 5, named with lower-case letters, digits and `_`. They start before the first step, Zelyq
  waits until each port answers (up to 60 seconds), and they are removed when the run ends, however
  it ended.
- Steps also get `ZELYQ_SERVICE_<NAME>_HOST` and `ZELYQ_SERVICE_<NAME>_PORT`.
- On an SSH runner the runner's user must be able to use Docker; the ports are published on
  `127.0.0.1` only. Beside the local runner's container they share a network of their own with the
  run, and the host is the service's name. Not on Windows runners.

## Test reports

```yaml
- run: npx vitest run --reporter=junit --outputFile=reports/junit.xml
  tests: reports/**/*.xml
```

After the step, passed or failed, Zelyq reads the JUnit XML files (Jest, Vitest, pytest, Go, JUnit,
PHPUnit and .NET can all write it) and shows **2 passed · 1 failed · 1 skipped** on the step, with
each failing test's name and message. Files over 5 MB are skipped, with a line in the log.

## Checks on GitHub and GitLab

```yaml
source:
  repo: https://github.com/you/shop
  token: vault://GITHUB_TOKEN     # GitHub: "Commit statuses: write"; GitLab: "api"
  report-status: true
```

A run started for a commit (a push, a pull request, or `{"ref": "<40-character sha>"}`) reports
*pending* when it starts, then *success* or *failure*, as `zelyq/<pipeline name>` with a link to the
run. That is the check shown on a pull request. If the repository refuses, the run goes on and says
so in its log. GitHub Enterprise and self-hosted GitLab work too (any host with "gitlab" in its name
is GitLab).

## Tell someone how it ended

`notify` posts the result to a webhook: Slack, Discord, Mattermost or any address that takes JSON.

```yaml
notify:
  webhook: vault://SLACK_WEBHOOK
  on: [failed, timed_out]
```

Add `waiting` to hear when a run needs an approval.
