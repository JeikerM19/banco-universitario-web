# Etapa base: instala dependencias reproducibles con Node 22 LTS
FROM node:22-alpine AS base
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Etapa de desarrollo: servidor Vite con HMR para el perfil dev de Compose
FROM base AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Etapa de compilación: genera el bundle estático de producción en /app/dist
FROM base AS builder
COPY . .
RUN npm run build

# Etapa de producción: imagen ligera de Nginx sirviendo los archivos compilados
FROM nginx:1.27-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
