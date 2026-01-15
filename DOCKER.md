# 🍱 Restaurante Japonés - Configuración Docker

Este proyecto está dockerizado y listo para desplegar en un servidor junto con otros sitios web.

## 📋 Requisitos Previos

- Docker (v20.10 o superior)
- Docker Compose (v2.0 o superior)

## 🚀 Inicio Rápido

### 1. Configurar variables de entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar el archivo .env con tus configuraciones
# FRONTEND_PORT=80  # Puerto donde se expondrá el sitio
# FRONTEND_URL=http://tu-dominio.com
```

### 2. Construir y ejecutar los contenedores

```bash
# Construir las imágenes
docker-compose build

# Iniciar los servicios
docker-compose up -d

# Ver los logs
docker-compose logs -f
```

### 3. Verificar que todo funciona

- Frontend: http://localhost (o el puerto configurado en FRONTEND_PORT)
- Backend API: http://localhost:5000/api/health

## 🛠️ Comandos Útiles

```bash
# Detener los contenedores
docker-compose down

# Detener y eliminar volúmenes
docker-compose down -v

# Reconstruir sin caché
docker-compose build --no-cache

# Ver el estado de los servicios
docker-compose ps

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend

# Reiniciar un servicio
docker-compose restart backend

# Ejecutar comandos dentro del contenedor
docker-compose exec backend sh
docker-compose exec frontend sh
```

## 🌐 Despliegue en Servidor con Múltiples Sitios

### Opción 1: Usar diferentes puertos

Edita el archivo `.env` para cada proyecto con puertos diferentes:

```env
# Proyecto 1
FRONTEND_PORT=8001

# Proyecto 2
FRONTEND_PORT=8002
```

### Opción 2: Usar un reverse proxy (Recomendado)

Puedes usar **Nginx** o **Traefik** como reverse proxy principal para manejar múltiples sitios:

#### Con Nginx Proxy Manager:

1. Instala Nginx Proxy Manager en tu servidor
2. Configura cada proyecto con puertos internos diferentes
3. Crea proxy hosts en Nginx Proxy Manager apuntando a cada puerto

#### Con Traefik:

Modifica el `docker-compose.yml` para agregar labels de Traefik:

```yaml
services:
  frontend:
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.resjapones.rule=Host(`restaurante.tudominio.com`)"
      - "traefik.http.services.resjapones.loadbalancer.server.port=80"
```

## 📦 Estructura de los Contenedores

- **Backend**: Node.js 20 Alpine (API REST en puerto 5000)
- **Frontend**: Nginx Alpine (Aplicación React en puerto 80)
- **Network**: Red interna `resjapones-network` para comunicación entre servicios

## 🔒 Seguridad

- Los contenedores usan usuarios no privilegiados
- Las imágenes están basadas en Alpine Linux (ligeras y seguras)
- CORS configurado correctamente entre frontend y backend
- Health checks implementados para ambos servicios

## 📝 Personalización

### Cambiar el puerto del frontend:

```bash
# En .env
FRONTEND_PORT=3000
```

### Cambiar el puerto del backend:

Edita el archivo `docker-compose.yml`:

```yaml
backend:
  ports:
    - "5001:5000"  # Puerto externo:Puerto interno
```

### Agregar variables de entorno adicionales:

Edita el archivo `docker-compose.yml` en la sección `environment` del servicio correspondiente.

## 🐛 Solución de Problemas

### Los contenedores no inician:

```bash
# Ver logs detallados
docker-compose logs

# Verificar que los puertos no estén en uso
netstat -tuln | grep :80
netstat -tuln | grep :5000
```

### El frontend no se conecta al backend:

1. Verifica que la variable `FRONTEND_URL` en `.env` sea correcta
2. Revisa los logs del backend: `docker-compose logs backend`
3. Verifica la configuración de CORS en `backend/server.js`

### Reconstruir después de cambios en el código:

```bash
# Detener contenedores
docker-compose down

# Reconstruir imágenes
docker-compose build

# Iniciar de nuevo
docker-compose up -d
```

## 📚 Más Información

Para más detalles sobre el desarrollo del proyecto, consulta los README en:
- `frontend/README.md`
- Backend documentation en el código fuente

## 🤝 Contribución

Este proyecto es para uso interno. Para reportar problemas, contacta al equipo de desarrollo.
