FROM node:24-alpine AS deps
WORKDIR /app
RUN npm install -g pnpm@11
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

FROM deps AS build
# NEXT_PUBLIC_ values are built into the pages: rebuild the image after changing one.
ARG NEXT_PUBLIC_EMAILJS_SERVICE_ID
ARG NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
ARG NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID
ARG NEXT_PUBLIC_EMAILJS_DEMO_TEMPLATE_ID
ARG NEXT_PUBLIC_EMAILJS_APPLY_TEMPLATE_ID
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_SITE_URL=https://friensys.com
ENV NEXT_TELEMETRY_DISABLED=1 NEXT_OUTPUT=standalone
COPY . .
RUN pnpm build

FROM node:24-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
