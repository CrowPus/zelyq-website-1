---
title: Preview domains
description: Serve every preview at its own HTTPS name, with one DNS record, one certificate and no open ports.
---

With a preview domain, every running preview gets an address of its own, such as `coffee-shop-5fd3c2.example-previews.com`. No preview has a public port. Your web server sends every such name to Zelyq, which finds the app by the last six characters and forwards the request, live reload included.

## Use a domain of its own

Previews are other people's code. Put them on a domain used for nothing else, never a subdomain
of the app's domain. On the app's domain, a hostile preview could set cookies the app reads, and
a phishing page could pass for you.

Zelyq refuses a preview domain on the same site as the app: one that covers the app's address,
or sits beside it under the same registered domain (`previews.example.com` next to
`zelyq.example.com`). It checks again when the app's address changes, and at start-up. A domain set
in the setting holds previews only: any other name under it (`www.`, `login.`, the domain itself)
gets a "not running" page, never the app.

A test server with no spare domain yet may set `ZELYQ_ALLOW_SAME_SITE_PREVIEWS=true` to use a
subdomain of its own site. Never on a server customers use.

For a public service, also add the domain to the [Public Suffix List](https://publicsuffix.org).
Browsers then treat every preview as a site of its own, so one customer's preview cannot set
cookies for another's. It takes weeks to reach browsers, so apply early.

## Set it up

:::steps
### Point the names at your server

Add one wildcard DNS record: type **A**, name `*.example-previews.com`, value your server's public address.

### Get a wildcard certificate

A certificate for `*.example-previews.com` has to be proven through DNS. With certbot, use the plugin for your DNS provider, so that renewals work by themselves. For Cloudflare:

```bash
sudo apt install -y certbot python3-certbot-dns-cloudflare
sudo certbot certonly --dns-cloudflare \
  --dns-cloudflare-credentials /root/cloudflare.ini \
  -d example-previews.com -d '*.example-previews.com'
```

### Send every name to Zelyq

```nginx title="/etc/nginx/sites-available/zelyq-previews"
server {
    listen 443 ssl http2;
    server_name example-previews.com *.example-previews.com;

    ssl_certificate     /etc/letsencrypt/live/example-previews.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example-previews.com/privkey.pem;

    client_max_body_size 210m;

    location / {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;   # Zelyq finds the app by this name
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade           $http_upgrade;
        proxy_set_header Connection        "upgrade";
        proxy_read_timeout 3600s;
    }
}
```

### Turn it on

Set the domain in **Settings → Preview → Preview domain**. It applies at once. Emptying the field turns it off. `ZELYQ_PREVIEW_DOMAIN` sets it before the first start.

### Close the ports

Keep `ZELYQ_PREVIEW_HOST` at `127.0.0.1` and close 4300 to 4399 in the firewall. Only Zelyq needs to reach the previews now.
:::

## Private previews

An app's preview can be private: only people signed in to Zelyq who are members of the app's team
can open it. Knowing its address is not enough. Switch it on the app's page, under **Preview →
Team members only**. Apps start public, unless their stack says otherwise. Anyone who can change the app may make its preview private; only a team admin can make
it public again.

The server enforces it, on every request and every live-reload socket:

1. A visitor without a pass who opens the page is sent to Zelyq's own address
   (`/api/projects/<id>/preview/access`), where their Zelyq session is.
2. Zelyq checks they are in the app's team and sends them back with a ticket: signed, for this app
   only, good for one minute and one use.
3. The preview trades the ticket for a pass: a cookie on the preview's own name
   (`__Host-zelyq_preview`, HttpOnly, Secure, partitioned so it also works inside the editor's
   frame). The app's own code never receives it.
4. Every later request needs the pass, and its person must still be in the team (asked again
   every 30 seconds). A pass lasts 12 hours; then the visitor goes through Zelyq again, without
   noticing if they are still signed in.

Anything else (a script, an API call, a socket without a pass) gets `401`, and the app's dev
server never sees it. Someone outside the team gets nothing at step 2, not even whether the app
exists. Tickets and passes are signed with the server's encryption key (`ZELYQ_SECRET_KEY`), so
they work across restarts and across servers that share it.

A private preview starts only where Zelyq is the one way in. Otherwise starting it is refused, and
the message says the setting to change; the app's page shows the same message under **Team members
only** before anyone presses Start.

| The server | A server admin changes |
| --- | --- |
| Previews run on a remote runtime host | `ZELYQ_RUNTIME=container`, then restart Zelyq |
| Previews listen on another address than loopback | Server settings → Preview → **Preview host** to `127.0.0.1` (`ZELYQ_PREVIEW_HOST`), then restart Zelyq |
| Previews are opened by port (a `{port}` address template, answered by a web server of the machine's own) | Server settings → Preview → **Preview domain** (`ZELYQ_PREVIEW_DOMAIN`): a domain of its own, with a wildcard DNS record and certificate. See [Set it up](#set-it-up) |
| Zelyq's own address is not set, so a visitor cannot be sent to sign in | Server settings → Email → **Public web address** (`ZELYQ_PUBLIC_URL`) |

Meanwhile a team admin can make the preview public on the app's page. A server with no preview
address for other machines at all (no template) keeps previews on the machine itself, so a private
one starts there.

## Watching it

Zelyq checks named previews every hour, from outside, the way a visitor's browser reaches them:

- **The wildcard name:** it resolves.
- **The certificate visitors get:** valid, with time left.
- **The certificate on the server:** the one renewal replaces. Behind Cloudflare it is not the
  one visitors see, so it is checked separately.
- **The preview router:** it answers.

When something needs attention, Zelyq emails the server's administrators and sends the
`previews.attention` event. It emails and sends `previews.recovered` again when everything is
fine. A certificate with under three weeks left counts as needing attention. Under one week, or
untrusted, or anything not answering, counts as down.

A bad result is checked again five minutes later before anyone hears of it, so one network
hiccup is not an email. What was last said is kept in the database, so a restart does not say
it again. A preview problem is shown in the server's health but never marks the whole server
down.

The report is also at `GET /api/admin/v1/previews` in the [admin API](/docs/admin-api). Add
`?refresh=1` to check now.

## Previews by port, behind nginx

An older way, used only while no preview domain is set. nginx reads the port from the name and forwards to it.

By default a running preview is advertised at `http://<browser-host>:<port>` — the browser's own
address plus a port from `ZELYQ_PREVIEW_PORT_MIN..MAX`. That works on a laptop, or on a VM reached
by a bare IP with those ports opened. It does **not** work behind a real domain with HTTPS: HSTS
rewrites the `http://` to `https://` on a port nothing serves TLS on, and the app can't iframe an
`http://` preview from an `https://` page (mixed content).

Reverse-proxy each preview over one HTTPS origin instead:

1. **DNS** — a wildcard `*.preview.example.com` → the host.
2. **Cert** — a wildcard TLS cert for `*.preview.example.com` (Let's Encrypt DNS-01).
3. **nginx** — one vhost that maps the port out of the subdomain:

   ```nginx
   server {
       listen 443 ssl http2;
       server_name ~^p(?<pport>\d+)\.preview\.example\.com$;

       ssl_certificate     /etc/letsencrypt/live/preview.example.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/preview.example.com/privkey.pem;

       location / {
           # proxy_pass carries a variable, so the URI must be explicit.
           proxy_pass http://127.0.0.1:$pport$request_uri;
           proxy_http_version 1.1;
           proxy_set_header Upgrade    $http_upgrade;   # Vite HMR is a WebSocket
           proxy_set_header Connection "upgrade";
           # Vite / Next / CRA reject an unknown external Host with a 403
           # (`server.allowedHosts`). Hand the dev server a Host it trusts;
           # keep the real one on X-Forwarded-Host.
           proxy_set_header Host             127.0.0.1:$pport;
           proxy_set_header X-Forwarded-Host $host;
           proxy_read_timeout 3600s;
       }
   }
   ```

4. **Zelyq** — set `ZELYQ_PREVIEW_URL_TEMPLATE` to the matching template and restart:

   ```env
   ZELYQ_PREVIEW_URL_TEMPLATE=https://p{port}.preview.example.com
   ```

   `{port}` is substituted with the assigned port; the app and the agent then use that URL as-is.
   This works the same way with `ZELYQ_RUNTIME=remote`: the setting lives here, not on the runtime
   host, and the address the host reports is replaced with the one your proxy serves.
   Keep `ZELYQ_PREVIEW_HOST` at `127.0.0.1` (previews only need to be reachable from nginx) and
   leave the `4300-4399` range closed at the firewall.

5. **Let the editor frame the preview.** The editor embeds the preview in an `<iframe>`. If your
   proxy sends `X-Frame-Options: SAMEORIGIN` (a common global default), that cross-host frame is
   blocked. On the preview vhost, replace it with a `frame-ancestors` policy scoped to the editor
   origin — defining any `add_header` in the `server` block drops the inherited set, so the
   `X-Frame-Options` simply stops being sent:

   ```nginx
   add_header Content-Security-Policy "frame-ancestors https://app.example.com" always;
   ```
