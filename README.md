# Frutería Alberto · Página web

Web estática de una sola página para **Frutería Alberto** (Ctra. de Ledesma, 60, Salamanca).

- Hecha con HTML, CSS y JavaScript sin frameworks ni backend.
- Sin cookies, analítica ni peticiones a servicios externos salvo los enlaces de WhatsApp, teléfono, correo y Google Maps.
- Tipografías locales (Fraunces y Manrope, licencia SIL OFL incluida en `assets/fonts/`).

## Cómo verla

Abre `index.html` directamente en el navegador o sirve la carpeta con un servidor local:

```bash
python -m http.server 8000
```

Después entra en `http://localhost:8000`.

## Archivos

| Archivo | Uso |
| --- | --- |
| `index.html` | Estructura, textos, datos de contacto y enlaces |
| `styles.css` | Diseño, colores, animaciones y adaptación a móvil |
| `script.js` | Galerías, visor de fotos, menú móvil y navegación activa |
| `assets/img/` | Carpetas donde se guardan las fotos de cada apartado |
| `assets/fonts/` | Tipografías locales y sus licencias |

## Añadir fotos

Las tres galerías están preparadas para funcionar solas:

- `fruta` (Fruta) → `assets/img/fruta/`
- `verdura` (Verdura) → `assets/img/verdura/`
- `cestas` (Cestas para regalo y de Navidad) → `assets/img/cestas/`

Mientras no haya fotos, la web muestra tarjetas con la ilustración de cada categoría y el aviso «Foto próximamente».

En el apartado `cestas` van juntas las fotos de cestas para regalo y las de Navidad. Para que los marcadores de Navidad sigan usando su ilustración propia, cada marcador admite la propiedad opcional `ilustracion` (`"illus-cesta"` o `"illus-navidad"`); las fotos reales no la necesitan.

Para poner fotos reales:

1. Copia las imágenes en la carpeta del apartado correspondiente. Se recomienda formato `.jpg` o `.webp`, proporción vertical (por ejemplo 900 × 1125 px) y un peso inferior a 300 KB. La web recorta las fotos para llenar cada tarjeta (`object-fit: cover`), así que deja el motivo centrado y sin texto pegado a los bordes. La proporción final cambia según el número de fotos (vertical con 3, cuadrada con 2 o 4), pero las medidas de 900 × 1125 px son solo una orientación.
2. Abre `script.js` y busca el bloque `GALERIAS` al principio del archivo.
3. Dentro de la categoría, añade una entrada por cada foto:

```js
fruta: {
  etiqueta: "Fruta",
  ilustracion: "illus-fruta",
  fotos: [
    {
      src: "assets/img/fruta/naranjas.jpg",
      alt: "Naranjas y mandarinas recién recogidas",
      titulo: "Cítricos de temporada",
    },
  ],
  placeholders: [],
},
```

- `src`: ruta desde la raíz del proyecto.
- `alt`: descripción de la imagen (obligatoria para accesibilidad y SEO). Si falta, se usa `titulo`.
- `titulo`: texto opcional que se muestra sobre la foto y en el visor ampliado.

En cuanto una categoría tiene al menos una foto, sus marcadores desaparecen. Los marcadores de las categorías que aún no tengan fotos se mantienen.

Si una ruta no existe, la tarjeta muestra «No se pudo cargar la foto» en lugar de un icono roto, y el visor ampliado avisa de que esa foto no está disponible.

## Cambiar los datos de contacto

Los datos actuales son:

- WhatsApp y teléfono: `660 993 204` (`+34660993204` para los enlaces)
- Correo: `fatimafruta@gmail.com`
- Dirección: `Ctra. de Ledesma, 60 · Salamanca`
- Horario: `09:00 – 14:30` y `17:00 – 20:00`

Para cambiarlos, busca y reemplaza en `index.html`:

- `34660993204` dentro de los enlaces de WhatsApp y en `tel:+34660993204`.
- El teléfono visible aparece como `660&nbsp;993&nbsp;204` (con espacios que no se parten al final de línea) y como `660 993 204` en los `aria-label`; cambia ambas formas.
- `fatimafruta@gmail.com`.
- La dirección y el enlace de Google Maps (`Carretera%20de%20Ledesma%2060...`).
- Los horarios en la barra superior, el apartado de contacto y el pie de página.
- El mensaje de WhatsApp está codificado en el parámetro `?text=` de cada enlace. Si lo cambias, codifícalo de nuevo (por ejemplo con `encodeURIComponent`).
- El bloque JSON-LD del `<head>` también contiene el teléfono, el correo y la dirección.

## Notas de diseño

- Apartados: Fruta, Verdura y Cestas para regalo y de Navidad, además de Inicio y Contacto.
- Colores principales: fondo `#F9FAF8`, principal `#2D6A4F`, acento `#F48C06`.
- El botón «Haz tu pedido» abre WhatsApp con el mensaje: «Hola, Frutería Alberto. Me gustaría hacer un pedido.».
- En móvil hay un botón fijo inferior con «Haz tu pedido».
- Las animaciones respetan la preferencia `prefers-reduced-motion`.
- El visor de fotos se maneja con teclado: `Esc` para cerrar y flechas izquierda/derecha para cambiar de foto (cuando hay más de una).
