---
title: Domains and HTTPS
description: Give a deployed app its own address with a free certificate, and ship new versions without downtime.
---

Give an app the exact address people type, such as `example.com`, `www.example.com` or
`shop.example.com`. It gets HTTPS, and new versions without downtime.

**For each app:**

1. Deploy it once (with a pipeline), then on Deployments press **Logs · manage** on it.
2. Under **Address**, type the name and press **Save**. Tick **Also www.example.com** to send that
   name on to the main one.
3. Add the DNS record the page shows, where your domain is managed: type **A**, the name (written `@`
   for the domain itself at most providers), value the machine's public IP.
4. Open ports **80** and **443** on the machine (and in the cloud's firewall).

A live app moves to its new address at once; no new deploy is needed. Every later deploy keeps it.
One name belongs to one app.

**Or a subdomain for every app.** Give the environment a domain (**A subdomain for every app**, such
as `apps.example.com`) and each app without an address of its own gets `<app>.apps.example.com`.
One DNS record covers them all: `*.apps.example.com`. A deploy step can also name the app's address
with `domain: shop.example.com`; an address set on the app's page comes first.

```yaml
- deploy:
    to: staging
    port: 3000
```

With an address, `host-port` and `url` are not used.

**What happens.** Zelyq runs a small proxy ([Caddy](https://caddyserver.com)) on the machine, as the
container `zelyq-proxy`. It takes free certificates from Let's Encrypt and renews them by itself. On
each deploy:

1. The new version starts **beside** the running one (`zelyq-shop-staging-12`). Nobody is sent to it
   yet.
2. Zelyq checks it answers, from inside the proxy.
3. Only then does the proxy send people to it, without dropping a connection, and the old version is
   removed.

If the new version does not come up, nobody notices: the running version was never touched. The
step fails with "The running version was not touched".

**HTTPS choices** (the environment's **HTTPS** setting):

| Choice | When |
| --- | --- |
| Automatic (recommended) | The machine is on the internet with ports 80 and 443 free and open. |
| My own web server is in front | nginx or Apache already serves other sites on the machine. See below. |
| Zelyq's own certificate | Testing, or a private network. Browsers warn until they trust it. |
| Off | Plain HTTP, for example behind a load balancer that already does HTTPS. |

## When nginx (or Apache) already uses 80 and 443

Keep your web server; Zelyq goes behind it.

1. Edit the environment and choose HTTPS: **My own web server is in front**. Zelyq's proxy then
   listens on a private port (8081 unless you choose another) on `127.0.0.1` only.
2. Set the app's address on its page, and press **Set it up for me**. Zelyq connects to the machine,
   adds an nginx site of its own for the name (`zelyq-example.com.conf`; your other sites are not
   touched, and a name another site already serves is left alone), checks it with `nginx -t`, reloads
   nginx, and gets the certificate with `certbot` (installing it if needed). This needs the machine's
   user to have `sudo` without a password, as cloud machines usually do; otherwise the page shows the
   lines to paste yourself.
3. The address shown is `https://example.com`, with no port.

Changing an environment's HTTPS setting or proxy ports applies at once to the apps live there; no new
deploy is needed.

Zelyq then opens the address the way a visitor would, and says plainly what is missing: the DNS
record, the nginx lines, or the certificate.

If a deploy says the proxy's ports are used by something else, it now says by what (a container, or
a program such as nginx) before building anything.
