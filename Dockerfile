FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# next/font/google downloads the fonts here, so the build needs network access
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next-build ./.next-build
COPY --from=build /app/next.config.mjs ./
COPY --from=build /app/public ./public
USER node
EXPOSE 3000
# GITHUB_USERNAME (and optionally GITHUB_TOKEN) are runtime variables: docker run -e GITHUB_USERNAME=...
CMD ["npm", "start"]
