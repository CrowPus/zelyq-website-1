# The Zelyq website, built once from this source (the test pipeline) and run as it is on test and production.
# Plans, prices and pricing questions are read from Zelyq Accounts while it runs (src/lib/plans.ts).
FROM node:22-bookworm-slim AS build
WORKDIR /site
RUN npm install -s -g pnpm@9.15.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Search engines are welcome in the image: the test server's own web server tells them to stay away there.
RUN SITE_INDEXABLE=true pnpm build && node scripts/check-dist.mjs

FROM node:22-bookworm-slim
WORKDIR /site
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=80 HOSTNAME=0.0.0.0
# Port 80 as before, without running as root: node may open low ports, nothing else changes.
# wget: the servers check health with `wget -qO- http://127.0.0.1/healthz`, as for the old image.
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends libcap2-bin wget \
  && setcap cap_net_bind_service=+ep "$(command -v node)" \
  && apt-get purge -y -qq libcap2-bin && rm -rf /var/lib/apt/lists/*
COPY --from=build --chown=node:node /site/.next/standalone ./
COPY --from=build --chown=node:node /site/.next/static ./.next/static
COPY --from=build --chown=node:node /site/public ./public
USER node
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=5 CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1
CMD ["node", "server.js"]
