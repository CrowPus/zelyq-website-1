---
title: Service keys
description: Let a server, a CI job or a script read the secrets it is allowed to, through the API or the zelyq command.
---

## Create a key

**Vault → Service keys** (admins and owners). One key per system: a deploy server, a CI job, a
cluster.

When you create a key you choose:

| Option | Meaning |
| --- | --- |
| It may | `list` names, `read` values, `write` values (never a Protected one) |
| Only these names | Patterns like `STRIPE_*`; empty means every secret |
| Only from these addresses | IPs or ranges like `203.0.113.0/24`; empty means anywhere |
| Expires | An optional date |

The key (`zvk_…`) is **shown once**. Zelyq keeps only its hash. **Rotate** makes a new key with the same
settings and stops the old one at once; **Revoke** stops it. The list shows when and from where each
key was last used, and every fetch is in the Activity tab.

A key that may **Start pipeline runs** can also [start a pipeline](/docs/pipeline-triggers#from-a-script-or-another-ci).

## Read and write secrets over HTTP

Send the key as `Authorization: Bearer zvk_…`.

```bash
# Names this key may see                       (scope: list)
curl -H "Authorization: Bearer $ZELYQ_VAULT_KEY" https://zelyq.example.com/api/v1/vault/secrets

# One value                                     (scope: read)
curl -H "Authorization: Bearer $ZELYQ_VAULT_KEY" \
  https://zelyq.example.com/api/v1/vault/secrets/STRIPE_KEY_LIVE
# → {"name":"STRIPE_KEY_LIVE","value":"sk_live_…"}

# Several at once                               (scope: read)
curl -H "Authorization: Bearer $ZELYQ_VAULT_KEY" \
  "https://zelyq.example.com/api/v1/vault/secrets?names=STRIPE_KEY_LIVE,DB_PASSWORD"
# → {"secrets":[{"name":…,"value":…}],"missing":[]}

# Set a value                                   (scope: write)
curl -X PUT -H "Authorization: Bearer $ZELYQ_VAULT_KEY" -H "content-type: application/json" \
  -d '{"value":"tok-123"}' https://zelyq.example.com/api/v1/vault/secrets/PIPELINE_TOKEN
```

A refusal always says why: the key is invalid, revoked or expired, lacks the scope, may not access
that name, or is used from an address it does not allow. Requests are limited to 300 a minute per key.

## Run a program with its secrets

Starts any program with its secrets in its environment, with nothing written to disk. The service key
is the only thing the machine needs.

```bash
export ZELYQ_URL=https://zelyq.example.com
export ZELYQ_VAULT_KEY=zvk_…            # from Vault → Service keys

zelyq vault run -- node server.js       # every secret the key may list
zelyq vault run --only STRIPE_KEY_LIVE,DB_PASSWORD -- ./deploy.sh
zelyq vault get STRIPE_KEY_LIVE         # print one value, for scripts
zelyq vault list                        # the names this key may see
```

The program gets the secrets but not `ZELYQ_VAULT_KEY` itself, its exit code is the command's, and
signals pass through. The key is read only from the environment, never from a flag, so it stays out of
shell history. The command is in `apps/cli` (`pnpm --filter @zelyq/cli build`, then
`node apps/cli/dist/index.js`).
