# syntax=docker/dockerfile:1

# ---------- Etapa 1: build ----------
FROM node:22-alpine AS build

WORKDIR /app

# Copia apenas os manifestos primeiro para aproveitar o cache de camadas do
# Docker — só reinstala dependências quando package.json/lock mudarem.
COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

# ---------- Etapa 2: runtime ----------
FROM nginx:1.27-alpine AS runtime

# Remove o conteúdo padrão do Nginx e copia o build estático gerado
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html

# Configuração de SPA (fallback, gzip, cache, headers de segurança)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
