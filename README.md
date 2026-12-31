# Para mi Marilinda 💛

Web de recuerdos de Miguel y Mari, construida con React + Vite y preparada para GitHub Pages.

## Ejecutar localmente

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Contenido editable

- La estructura, las preguntas de «Somos así», los números y la carta están en `src/App.jsx`.
- Las fotos de la sección «Nuestra pequeña combinación» están en `public/mari.png` y `public/miguel.png`.
- La portada está en `public/Banner.png`.
- Los perfiles de Valorant están en `src/data/valorant.json`.
- Los componentes de Valorant están en `src/components/ValorantSection.jsx` y `src/components/ValorantSection.css`.

### Añadir fotos y videos a los recuerdos

1. Coloca los archivos en una carpeta como `public/media/`.
2. En el arreglo `memories` de `src/App.jsx`, cambia `src: ''` por la ruta, por ejemplo `src: 'media/recuerdo-01.jpg'` o `src: 'media/clip-01.mp4'`.
3. Usa `type: 'photo'` para imágenes o `type: 'video'` para videos MP4/WebM.
4. Al pulsar cada recuerdo, se abre una vista ampliada con navegación anterior/siguiente.

Para añadir clips de Valorant, coloca los MP4/WebM en `public/media/` y cambia el `src: ''` de cada elemento del arreglo `clips` en `src/App.jsx` por su ruta. Los clips se muestran con controles de reproducción y pantalla completa.

## Publicar en GitHub Pages

1. Sube el contenido del proyecto a la rama `main` de tu repositorio.
2. En GitHub, abre Settings → Pages y selecciona GitHub Actions como fuente de publicación.
3. El workflow `.github/workflows/deploy.yml` compila y publica el sitio automáticamente después de cada push a `main`.

Vite usa `base: './'` para que los recursos funcionen desde la ruta del repositorio.

## Privacidad

GitHub Pages publica un sitio accesible públicamente. Antes de subir fotos, videos, cartas o mensajes personales, asegúrate de que las personas que aparecen estén de acuerdo.
