FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN ls -la

ARG RESEND_API_KEY=dummy

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CHAT_WEBHOOK
ARG BASE_URL

ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_CHAT_WEBHOOK=${NEXT_PUBLIC_CHAT_WEBHOOK}
ENV BASE_URL=${BASE_URL}

ENV RESEND_API_KEY=${RESEND_API_KEY}

ARG ENVIRONMENT
RUN if [ "$ENVIRONMENT" = "prod" ] && [ -f "./public/prod.robots.txt" ]; then \
      cp -f ./public/prod.robots.txt ./public/robots.txt && \
      echo "✔ Applied prod.robots.txt"; \
    else \
      echo "prod.robots.txt missing or ENVIRONMENT is not prod"; \
    fi
RUN npm run build -- --no-lint

# Stage: production image
FROM node:22-alpine

WORKDIR /app

# Copy only necessary files from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]