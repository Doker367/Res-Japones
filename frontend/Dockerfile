# Frontend Dockerfile - Multi-stage build
# Etapa 1: Construcción
FROM node:20-alpine AS builder

#linea para instalar wget
RUN apk add --no-cache wget

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar todas las dependencias (incluyendo devDependencies para build)
RUN npm install

# Copiar el resto del código
COPY . .
# Construir la aplicación
#RUN npm run build

####

# Construir la aplicacion usando la variable de entorno
ARG VITE_API_URL
RUN VITE_API_URL=$VITE_API_URL npm run build
RUN ls -la /app
####


# Etapa 2: Producción con Nginx
FROM nginx:alpine

# Copiar la configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos construidos desde la etapa anterior
COPY --from=builder /app/dist /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80

# Nginx se ejecuta en foreground por defecto
CMD ["nginx", "-g", "daemon off;"]
