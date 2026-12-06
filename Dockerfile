FROM node:22-alpine
WORKDIR /app
COPY package.json index.mjs server.json glama.json .mcp.json ./
RUN chmod +x index.mjs
CMD ["node", "index.mjs"]
