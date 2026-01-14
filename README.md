# 🍣 Restaurante Japonés Premium - Instrucciones de Ejecución

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Backend (Node.js + Express)

```bash
# Navegar a la carpeta backend
cd backend

# Las dependencias ya están instaladas, pero si necesitas reinstalar:
npm install

# Iniciar el servidor backend
npm run dev
```

El servidor backend correrá en: **http://localhost:5000**

### 2. Frontend (React + Vite + Tailwind)

```bash
# Abrir una nueva terminal
# Navegar a la carpeta frontend
cd frontend

# Las dependencias ya están instaladas, pero si necesitas reinstalar:
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

El frontend correrá en: **http://localhost:5173**

## 🌐 Acceso a la Aplicación

Una vez ambos servidores estén corriendo:

1. Abre tu navegador
2. Ve a: **http://localhost:5173**
3. ¡Disfruta de la experiencia japonesa premium!

## 📁 Estructura del Proyecto

```
Res-Japones/
├── frontend/                 # Aplicación React
│   ├── src/
│   │   ├── animations/      # Animaciones (Sakura, scroll)
│   │   ├── components/      # Componentes reutilizables
│   │   │   ├── common/      # Button, Card, Navbar
│   │   │   ├── chatbot/     # Itamae Chatbot
│   │   │   └── ui/          # KanjiDecoration
│   │   ├── sections/        # Secciones de página
│   │   ├── layouts/         # Layout principal
│   │   ├── services/        # API calls
│   │   └── styles/          # CSS global
│   └── package.json
│
└── backend/                  # API Node.js + Express
    ├── controllers/         # Lógica de negocio
    ├── routes/              # Rutas API
    ├── services/            # Servicios
    ├── server.js            # Servidor principal
    └── package.json
```

## 🎨 Características Principales

### Frontend:
- ✅ **Hero Section** cinematográfico con animaciones
- ✅ **Menú** categorizado por tipo (Sushi, Ramen, Sashimi, Tempura)
- ✅ **Omakase** - Experiencia premium del chef
- ✅ **Tradición** - Historia y filosofía Wabi-Sabi
- ✅ **Reseñas** - Carrusel animado con testimonios
- ✅ **Ubicación** - Mapa de Google Maps integrado
- ✅ **Contacto** - Formulario funcional
- ✅ **Chatbot Itamae** - Asistente con personalidad japonesa
- ✅ **Animación Sakura** - Pétalos cayendo (toggleable)
- ✅ **Microinteracciones** - Efectos katana, hover, scroll

### Backend:
- ✅ **API RESTful** con Express
- ✅ **Endpoint de Contacto** - Recibe mensajes del formulario
- ✅ **Endpoint de Reseñas** - Devuelve testimonios
- ✅ **Endpoint de Chatbot** - Respuestas inteligentes con patrón matching
- ✅ **CORS** configurado
- ✅ **Validación** de datos

## 🤖 Chatbot Itamae

El chatbot responde a preguntas sobre:
- Menú (sushi, ramen, sashimi, tempura)
- Omakase
- Horarios
- Ubicación
- Reservaciones

Ejemplos de preguntas:
- "¿Qué es omakase?"
- "Cuéntame sobre el menú"
- "¿Cuándo están abiertos?"
- "Quiero hacer una reservación"

## 🎨 Paleta de Colores

- **Negro profundo**: #0b0b0b
- **Rojo japonés**: #c1121f
- **Marfil**: #f5f5f5
- **Oro acento**: #d4af37

## 📝 Variables de Entorno

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 🐛 Solución de Problemas

### El backend no inicia
```bash
cd backend
npm install
npm run dev
```

### El frontend no inicia
```bash
cd frontend
npm install
npm run dev
```

### Error de CORS
Asegúrate que el backend esté corriendo antes que el frontend.

### Animaciones lentas
Desactiva la animación de Sakura usando el botón 🌸 en la esquina superior derecha.

## 🚢 Construcción para Producción

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
npm start
```

## 🎯 Próximos Pasos (Opcional)

- Conectar a base de datos (MongoDB/PostgreSQL)
- Implementar autenticación de usuarios
- Integrar IA real para el chatbot (OpenAI, Claude)
- Agregar sistema de reservaciones
- Implementar carrito de compra
- Añadir video real en el Hero
-terminar la traduccion del menu 

## 📞 Soporte

Para cualquier pregunta o problema, contacta al equipo de desarrollo.

---

**いらっしゃいませ!** (¡Bienvenido!)

🍣 **Sushi Samurai** - Experiencia Culinaria Japonesa Premium
