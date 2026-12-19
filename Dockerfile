FROM node:24-bookworm-slim AS build
WORKDIR /project
COPY package*.json ./
RUN npm ci --no-fund --no-audit
COPY app/ app/
COPY scripts/ scripts/
COPY shared/ shared/
RUN npm run build && npm prune --omit=dev
FROM node:24-bookworm-slim
WORKDIR /srv/flatloop
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4040
COPY --from=build /project/node_modules/ node_modules/
COPY --from=build /project/public/ public/
COPY server/ server/
COPY shared/ shared/
COPY package.json ./
RUN mkdir data && chown node:node data
USER node
EXPOSE 4040
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:4040/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","server/start.mjs"]
