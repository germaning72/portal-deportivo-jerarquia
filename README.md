# Portal Deportivo — Jerarquía Basketball Club

> **El talento se desarrolla. La jerarquía se construye.**

Sitio web oficial de Jerarquía Basketball Club (Santiago de Surco, Lima, Perú).
Sitio estático en HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Estructura

```
index.html          Página única con todas las secciones
css/styles.css      Estilos, temas claro y oscuro, responsive
js/main.js          Tema, menú móvil, navegación activa, galería con visor
assets/img/         Fotos optimizadas (WebP; JPG para redes sociales)
assets/logo/        Escudo y favicons
assets/video/       Videos comprimidos
netlify.toml        Configuración de despliegue y caché
originales/         Fotos y videos originales de Drive (no se suben a GitHub)
```

## Secciones

Inicio · El club (historia, misión, visión, objetivo, directivos) · Identidad (“La jerarquía se construye”) ·
Mentalidad · Metodología · Valores · Uniformes · Categorías y horarios · Competencias y galería · Proyección 2027 · Contacto.

## Ver en local

Abre `index.html` con doble clic en el navegador. Para probar como servidor:

```bash
npx serve .
# o
python -m http.server 8000
```

## Despliegue en Netlify

1. Sube el proyecto a un repositorio de GitHub.
2. En Netlify: **Add new site → Import an existing project → GitHub** y elige el repositorio.
3. Build command: *(vacío)* · Publish directory: `.`
4. Cada `git push` a la rama principal publica automáticamente.

## Editar contenido

- **Textos:** directamente en `index.html` (cada sección está comentada).
- **WhatsApp:** número `51926881997`; los mensajes van en los enlaces `https://wa.me/51926881997?text=...`.
- **Fotos de la galería:** agrega un `<button class="gallery__item" data-cat="sub15" ...>` en la sección Competencias.
  Valores de `data-cat`: `sub13`, `sub15`, `sub17`, `sub19`, `libre`.
- **Colores:** variables al inicio de `css/styles.css` (`--navy-*`, `--gold-*`, `--sky-*`).
