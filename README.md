# Vania, mi lugar favorito

Página web romántica e interactiva creada con HTML, CSS y JavaScript vanilla. Funciona localmente y puede publicarse gratis en GitHub Pages.

## Ejecutar el proyecto

1. Abre la carpeta `vania-mi-lugar-favorito` en Visual Studio Code.
2. Instala opcionalmente la extensión Live Server.
3. Abre `index.html` con Live Server o entra en la carpeta desde un navegador.

También puedes ejecutar un servidor local sin instalar dependencias:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Cambiar fotografías

Coloca los archivos locales en `assets/images/` usando estos nombres recomendados:

- `portada.jpg`
- `inicio.jpeg`
- `regalo.jpeg`
- `recuerdo-01.jpg`
- `recuerdo-02.jpeg`
- `recuerdo-03.jpeg` a `recuerdo-09.jpeg` (siete espacios adicionales en la galería)
- `final.jpeg`

Si conservas esos nombres, solo reemplaza los archivos. Si cambias el nombre o usas otros formatos, actualiza las rutas en `js/memories.js`.

La portada, el inicio y el cierre están configurados en `index.html`. Las fotografías de la galería se agregan desde `photos` en `anniversaryData`. Los espacios 03 a 09 usan los archivos con esos nombres y extensión .jpeg.

Ejemplo:

```javascript
photos: [
  {
    src: "assets/images/recuerdo-01.jpg",
    description: "Nuestro primer día",
    date: "20 de abril de 2026"
  }
]
```

## Cambiar videos

Coloca los videos en `assets/videos/` y agrégalos al arreglo `videos`:

```javascript
videos: [
  {
    src: "assets/videos/video-01.mp4",
    label: "Una tarde juntos",
    poster: "assets/images/recuerdo-02.jpeg"
  }
]
```

`poster` es opcional. Si no tienes miniatura, usa `""`.

## Cambiar nombres y apodos

Edita `person` y `nicknames` dentro de `js/memories.js`. Los textos principales también pueden modificarse desde ese archivo.

## Cambiar la fecha

Actualiza `startDate` con formato `AAAA-MM-DD`:

```javascript
startDate: "2026-04-20"
```

El contador calcula automáticamente los años, meses y días exactos desde esa fecha.

## Modificar las tarjetas

Edita los objetos dentro de `reasons`:

```javascript
reasons: [
  {
    title: "Tu sonrisa",
    message: "El mensaje que aparecerá al abrir la tarjeta."
  }
]
```

## Modificar la carta

Cambia el texto de `letter` en `js/memories.js`. Los saltos de línea dobles producen párrafos separados.

## Modificar la sorpresa final

Edita estas propiedades:

- `finalQuestion`
- `finalYes`
- `finalReplyLabel`
- `finalPromise`
- `finalClosing`

Las respuestas escritas se muestran únicamente dentro de la página y no se envían ni se guardan en servidores.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube todos los archivos de esta carpeta.
3. En GitHub, abre **Settings** → **Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama principal y la carpeta `/ (root)`.
6. Guarda los cambios y espera a que GitHub genere la URL.

No se necesitan instalaciones, compilaciones ni servicios externos.
