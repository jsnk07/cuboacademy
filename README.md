# CUBO+ Academy · cuboplus.academy

> **Prueba de concepto.** Este sitio es un prototipo en desarrollo: el inicio de sesión, las constancias, los certificados y algunas fechas son de demostración.
>
> Sitio publicado: https://jsnk07.github.io/cuboacademy/

Academia abierta de los programas CUBO de El Salvador, al estilo de Plan ₿ Academy:

| Escuela | Tema | Institución | Contacto |
|---|---|---|---|
| **CUBO+** | Bitcoin y Lightning | Oficina Nacional de Bitcoin (ONBTC) | bitcoin@bitcoin.gob.sv |
| **CUBO_ai** | Inteligencia artificial aplicada | ANIA | ania@ania.gob.sv |
| **CUBO_dc** | Técnicos de centros de datos (vertical de CUBO_ai) | ANIA | ania@ania.gob.sv |
| **CUBO_robotics** | IA física y robótica (vertical de CUBO_ai) | ANIA | ania@ania.gob.sv |

El contenido es libre y gratuito. Iniciar sesión solo sirve para guardar el progreso y las constancias.

## Páginas

| Archivo | Qué es |
|---|---|
| `index.html` | Inicio: las cuatro escuelas, el recorrido, la Cohorte 2027 y la verificación |
| `cursos.html` | Catálogo con filtros por escuela y nivel |
| `curso.html` | Página de curso (ejemplo: CUBO+ F4 Lightning Network) |
| `aula.html` | **Aula abierta**: las lecciones reales de F1–F5 de CUBO+ y CUBO_ai, con una pregunta de opción múltiple al final de cada lección, DIY, autoevaluación de 5 preguntas (se aprueba con 4) y constancias de módulo, en español e inglés |
| `panel.html` | Panel del estudiante: progreso y constancias |
| `verificar.html` | Verificación de certificados con huella propia |
| `certificado.html` | Diseño del certificado oficial (CUBO+ y CUBO_ai) |

Cada página tiene su versión en inglés (`index-en.html`, `cursos-en.html`, `curso-en.html`, `panel-en.html`, `verificar-en.html`, `certificado-en.html`); el Aula cambia de idioma dentro de la misma página. El selector ES/EN recuerda el idioma elegido y el sitio lo respeta al navegar. Las traducciones están en `tools/i18n.py`.

## Certificados verificables (sin terceros)

1. **Huella:** SHA-256 de los datos del certificado en JSON canónico (claves ordenadas, sin espacios): `cohorte`, `emisor`, `fecha`, `id`, `nombre`, `programa`. Se imprime en el certificado junto con el código y un QR a `cuboplus.academy/verificar/<id>`.
2. **Firma:** la ONBTC firma los certificados de CUBO+ y ANIA los de CUBO_ai, CUBO_dc y CUBO_robotics, con su clave pública publicada.
3. **Bitcoin:** las huellas de cada graduación se agrupan en una raíz de Merkle y se anclan con OpenTimestamps.

```bash
echo -n '{"cohorte":"2027","emisor":"ONBTC","fecha":"2027-07-17","id":"CP-2027-0042","nombre":"…","programa":"CUBO+"}' | sha256sum
ots verify CP-2027-0042.ots
```

Las constancias de módulo del Aula abierta reconocen estudio autónomo; no sustituyen la credencial oficial de cada programa.

## Cómo se construye

- `design/` tiene las fuentes del diseño (`*.dc.html`).
- `tools/build_site.py` las convierte en las páginas de la raíz. Las pantallas interactivas corren con `assets/dc-lite.js`, un motor pequeño sin dependencias.
- `tools/build_aula.py` genera `assets/aula.json` a partir de las guías del estudiante de [`jsnk07/cubo-2027`](https://github.com/jsnk07/cubo-2027) y [`jsnk07/cubo_ai-2027`](https://github.com/jsnk07/cubo_ai-2027).

```bash
python3 tools/build_aula.py ../ assets/aula.json   # carpeta que contiene cubo-2027 y cubo_ai-2027
python3 tools/build_quiz.py assets/aula.json        # agrega las preguntas de opción múltiple (tools/questions.py)
python3 tools/build_site.py
```

## Pendiente

- Cuentas reales: hoy el inicio de sesión es local (el avance se guarda en el navegador). Falta el servidor de cuentas.
- Firma y anclaje de certificados: definir la clave de cada institución y el proceso de emisión.
- Profesores, fechas de CUBO_ai, CUBO_dc y CUBO_robotics.
- Dominio: el sitio actual de cuboplus.academy sigue activo; este repositorio todavía no lo reemplaza.
