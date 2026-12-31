FROM node:24-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@11
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile
# NEXT_PUBLIC_ values are built into the pages: rebuild the image after changing one.
ARG NEXT_PUBLIC_EMAILJS_SERVICE_ID
ARG NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
ARG NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID
ARG NEXT_PUBLIC_EMAILJS_DEMO_TEMPLATE_ID
ARG NEXT_PUBLIC_EMAILJS_APPLY_TEMPLATE_ID
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_SITE_URL=https://friensys.com
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
