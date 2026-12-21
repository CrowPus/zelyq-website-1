---
title: HTTPS and proxies
description: Put Zelyq behind nginx with a certificate, WebSockets, large uploads and the right headers.
---

Put a web server in front of Zelyq to give it a name and a certificate. Without HTTPS, passwords and session cookies travel in the clear.

## nginx

```nginx title="/etc/nginx/sites-available/zelyq"
server {
    listen 443 ssl http2;
    server_name zelyq.example.com;

    ssl_certificate     /etc/letsencrypt/live/zelyq.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zelyq.example.com/privkey.pem;

    # The code view takes files up to 200 MB. nginx allows 1 MB by default.
    client_max_body_size 210m;

    location / {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        # The chat is a WebSocket, and a turn can run for minutes.
        proxy_set_header Upgrade    $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 3600s;
    }
}
```

Two lines matter more than they look:

- **`proxy_read_timeout`**: the default of 60 seconds cuts the agent off in the middle of an answer.
- **`client_max_body_size`**: without it, larger uploads fail with a bare `413`.

## Tell Zelyq

```bash title=".env"
ZELYQ_PUBLIC_URL=https://zelyq.example.com
ZELYQ_CORS_ORIGIN=https://zelyq.example.com
ZELYQ_TRUST_PROXY=true
ZELYQ_SERVER_HOST=127.0.0.1
```

`ZELYQ_TRUST_PROXY` makes Zelyq believe the proxy about the visitor's address and that the connection is HTTPS. Without it, the session cookie is not marked `Secure`.

> [!WARNING]
> Leave `ZELYQ_TRUST_PROXY` off when Zelyq is reached directly. Anyone can send those headers.

With `ZELYQ_SERVER_HOST=127.0.0.1` only the proxy can reach Zelyq. Close port 8787 in the firewall.

## Previews

Behind HTTPS, a preview on a plain port no longer loads: a browser refuses an `http://` page inside an `https://` one. Serve [previews by name](/docs/preview-domains).

## Runners behind an allowlist

If something in front of Zelyq lets only some visitors in, let three paths through for everyone: `/runner-agent/`, `/api/runner-agent/` and `/ws/runner-agent`. [Runners](/docs/runners) that connect to Zelyq need them, and each protects itself.
