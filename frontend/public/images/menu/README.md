# Imágenes del Menú

Esta carpeta contiene las imágenes de los platillos del menú del restaurante.

## Estructura Recomendada

```
menu/
├── sushi/           # Imágenes de sushi
├── ramen/           # Imágenes de ramen
├── sashimi/         # Imágenes de sashimi
├── tempura/         # Imágenes de tempura
├── yakitori/        # Imágenes de yakitori
├── donburi/         # Imágenes de donburi
├── appetizers/      # Imágenes de entrantes
└── omakase/         # Imágenes de omakase
```

## Cómo Agregar Imágenes

1. **Nombre de archivo:** Usa el ID del platillo como nombre (ej: `sus-001.jpg`)
2. **Formato recomendado:** JPG o WebP para mejor rendimiento
3. **Resolución:** 800x600px mínimo, aspect ratio 4:3
4. **Peso:** Máximo 200KB por imagen (optimiza antes de subir)

## Actualizar rutas en menuData.js

Una vez agregues las imágenes, actualiza el campo `image` en `/backend/data/menuData.js`:

```javascript
// De esto:
image: 'https://images.unsplash.com/photo-123...',

// A esto:
image: '/images/menu/sushi/sus-001.jpg',
```

## Herramientas de Optimización

- [TinyPNG](https://tinypng.com/) - Compresión de imágenes
- [Squoosh](https://squoosh.app/) - Convertir a WebP
- [ImageOptim](https://imageoptim.com/) - Mac optimization tool

## Imágenes Actuales

Actualmente el proyecto usa imágenes de Unsplash como placeholders. Reemplázalas con fotos reales de tus platillos para mejor autenticidad.
