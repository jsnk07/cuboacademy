# CUBO+ Academy · cuboplus.academy

> **Prueba de concepto.** Sitio en desarrollo: el inicio de sesión, las constancias, los certificados y algunas fechas son de demostración.
>
> Sitio publicado: https://jsnk07.github.io/cuboacademy/

Academia abierta de los programas CUBO de El Salvador.

| Escuela | Tema | Institución | Contacto |
|---|---|---|---|
| **CUBO+** | Bitcoin y Lightning | Oficina Nacional de Bitcoin (ONBTC) | bitcoin@bitcoin.gob.sv |
| **CUBO_ai** | Inteligencia artificial aplicada | ANIA | ania@ania.gob.sv |
| **CUBO_dc** | Técnicos de centros de datos (vertical de CUBO_ai) | ANIA | ania@ania.gob.sv |
| **CUBO_robotics** | IA física y robótica (vertical de CUBO_ai) | ANIA | ania@ania.gob.sv |

El contenido es libre y gratuito. Iniciar sesión solo sirve para guardar el progreso y las constancias.

## Tecnología

- **[Astro](https://astro.build) + TypeScript** para el sitio: páginas estáticas en español (`/`) e inglés (`/en/`).
- **C++ compilado a WebAssembly** para verificar certificados en el navegador: SHA-256 y pruebas de Merkle (`cpp/verify.cpp` → `public/verify.wasm`), sin dependencias.
- Las vistas interactivas (catálogo, Aula abierta, verificación) usan un renderizador propio de plantillas (`src/lib/render.ts`).
- Las fotos de clases y hackatones se muestran en un `<canvas>` con los colores de cada escuela (`src/islands/photoArt.ts`): la foto se tiñe de sombras a luces (azul marino, naranja y crema para CUBO+; azul para CUBO_ai; amarillo para la robótica) con una textura de impresión ligera, y aparece al hacer scroll como una trama que se resuelve en la foto. Al pasar el cursor, una lupa muestra la foto original.
- Al abrir el sitio, una computadora retro de líneas isométricas se dibuja, su teclado escribe «cubo+ academy» en las teclas reales, el texto aparece en pantalla y luego el logo de CUBO+ Academy se enciende en ella (una vez por visita; se omite con movimiento reducido).
- Al hacer scroll, los títulos aparecen letra por letra, los bloques de texto suben en secuencia y una barra superior marca el avance (`src/islands/reveal.ts`; se omite con movimiento reducido).
- En móvil y tableta (hasta 1100 px) el menú se abre con un botón de hamburguesa.
- La sección «La academia, conectada» del inicio (`src/components/Bento.astro`, `src/islands/bento.ts`) muestra la academia como un dispositivo conectado por cables a teclas de cada programa, con una pantalla LED de puntos; las tarjetas oscuras usan números de matriz de puntos y una onda de píxeles al cambiar.

## Páginas

| Ruta | Qué es |
|---|---|
| `/` | Inicio: una sección por programa (qué es, qué aprendes, cómo es el programa), el recorrido, hackatones recientes, la Cohorte 2027 y la verificación |
| `/eventos/` | Clases y hackatones de CUBO+ y CUBO_ai (2025–2026); los datos están en `src/data/eventos.ts` |
| `/cursos/` | Catálogo con filtros por escuela y nivel |
| `/curso/` | Página de curso (ejemplo: CUBO+ F4 Lightning Network) |
| `/aula/` | **Aula abierta**: lecciones de F1–F5 de CUBO+ y CUBO_ai, pregunta de opción múltiple al final de cada lección, DIY, autoevaluación de 5 preguntas (se aprueba con 4) y constancias de módulo |
| `/panel/` | Panel del estudiante |
| `/verificar/` y `/verificar/<código>/` | Verificación de certificados |
| `/certificado/` | Diseño del certificado oficial (CUBO+ y CUBO_ai) |

Cada ruta existe también en inglés bajo `/en/`. El selector ES/EN recuerda el idioma elegido.

## Estructura

```
src/
  pages/          rutas en español; pages/en/ en inglés
  views/          una vista por página (recibe el idioma)
  components/     encabezado, selector de idioma, animación de entrada y fotos en canvas
  data/           clases y hackatones
  layouts/        plantilla base
  templates/      marcado de las vistas interactivas
  islands/        lógica de las vistas interactivas (catálogo, aula, verificación, fotos)
  lib/            rutas, renderizador, verificador (WebAssembly)
  i18n/           textos en inglés
cpp/              verificador en C++, script de compilación y pruebas
scripts/          generación de datos (lecciones, preguntas, registro de certificados)
public/           imágenes, datos y verify.wasm
```

## Comandos

```bash
npm install
npm run dev          # servidor local
npm run build        # genera dist/
npm test             # prueba el verificador y los datos

npm run build:wasm   # recompila cpp/verify.cpp (requiere clang++ y wasm-ld)
```

### Datos del Aula

Las lecciones salen de las guías del estudiante de [`jsnk07/cubo-2027`](https://github.com/jsnk07/cubo-2027) y [`jsnk07/cubo_ai-2027`](https://github.com/jsnk07/cubo_ai-2027):

```bash
node scripts/build-aula.ts ../        # carpeta que contiene ambos repositorios
node scripts/build-quiz.ts            # agrega las preguntas de scripts/questions.ts
```

Para editar preguntas, cambia `scripts/questions.ts` (la opción correcta va primero) y vuelve a correr `build-quiz.ts`.

## Certificados verificables

1. **Huella:** SHA-256 de los datos del certificado en JSON canónico (claves ordenadas, sin espacios): `cohorte`, `emisor`, `fecha`, `id`, `nombre`, `programa`. Se imprime en el certificado junto con el código y un QR a `cuboplus.academy/verificar/<código>`.
2. **Lote:** las huellas de cada graduación forman un árbol de Merkle (padre = SHA-256(izquierda ‖ derecha)); cada certificado guarda su prueba hasta la raíz.
3. **Firma:** la ONBTC firma los certificados de CUBO+ y ANIA los de CUBO_ai, CUBO_dc y CUBO_robotics, con su clave pública publicada.
4. **Bitcoin:** la raíz de cada lote se ancla con OpenTimestamps.

`scripts/build-registry.ts` genera `public/data/registry.json` (hoy con datos de demostración). Verificación sin el sitio:

```bash
echo -n '{"cohorte":"2027","emisor":"ONBTC","fecha":"2027-07-17","id":"CP-2027-0042","nombre":"…","programa":"CUBO+"}' | sha256sum
ots verify CP-2027-0042.ots
```

## Publicación

El flujo `.github/workflows/deploy.yml` prueba, construye y publica en GitHub Pages en cada push a `main`. En **Settings → Pages**, la fuente debe ser **GitHub Actions**.

Para un dominio propio: `BASE_PATH=/ SITE_URL=https://cuboplus.academy npm run build`.

## Pendiente

- Cuentas reales: hoy el inicio de sesión es local (el avance se guarda en el navegador).
- Claves de firma de la ONBTC y de ANIA, y el anclaje de cada lote con OpenTimestamps.
- Profesores y fechas de CUBO_ai, CUBO_dc y CUBO_robotics.
