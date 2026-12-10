FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY src ./src
COPY dist ./dist
ENV NODE_ENV=production DECISION_GRAPH_DATA=/data DG_BOT_HOME=/data/nodes DG_READ_ROOT=/data DG_APP_DIR=/app DG_BOT_RUNTIME=chat MIND_PORT=5180
RUN mkdir -p /data && chown node:node /data
USER node
CMD ["npm","run","serve"]
