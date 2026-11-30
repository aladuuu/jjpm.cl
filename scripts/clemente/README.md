# Narración de Clemente

Los botones de escuchar reproducen archivos MP3 generados localmente con Kokoro-82M y la voz española `ef_dora`. No se necesita una API ni generar audio durante una visita.

## Regenerar

Requisitos: Python 3.12, Node.js y FFmpeg (incluido `ffprobe`). Cree un entorno virtual fuera del sitio y use su Python para instalar `requirements.txt`.

Desde la raíz del repositorio:

```sh
node scripts/clemente/build-narration-catalog.mjs
python scripts/clemente/generate-narration.py
python scripts/clemente/build-chapter-timings.py
python scripts/clemente/build-chapter-timings.py --scope anatomy
python scripts/clemente/build-chapter-timings.py --scope help
```

Para probar únicamente una narración:

```sh
python scripts/clemente/generate-narration.py --only intro
```

El catálogo se construye a partir de `content.js`, `section-help.js` y de los textos fijos de los controles. Incluye capítulos, anatomía, preguntas, pistas, respuestas, instrucciones de memoria y misiones de cuidados. Si se modifican textos fijos de la página, actualice también el catálogo.

El generador divide el texto en segmentos cortos, usa velocidad 0,92, añade pausas entre segmentos, normaliza el volumen y exporta MP3 mono a 24 kHz / 96 kbps. Los nombres incluyen una huella del texto y la configuración para permitir regeneraciones parciales. Solo escribe `audio-manifest.js` cuando están disponibles todas las grabaciones.

Antes de publicar, compruebe que el catálogo y el manifiesto tienen las mismas claves y pruebe reproducción, detención, cambio de capítulo y los dos estados de las pistas. Los audios anteriores que ya no figuren en el manifiesto pueden retirarse después de revisar el cambio.

Kokoro: https://huggingface.co/hexgrad/Kokoro-82M

Voz: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md

El modelo y el software Kokoro se publican con licencia Apache 2.0. No se distribuyen pesos del modelo ni dependencias en la página; solo las grabaciones y los textos originales de Clemente.

Los diez capítulos, las veinte partes del cuerpo y los tres textos de anatomía interna resaltan las palabras según las duraciones de fonemas de Kokoro y el reloj del audio. El generador de marcas verifica que los MP3 reconstruidos sean idénticos a los publicados. Regenerar las marcas después de cambiar el texto o el audio; si no coinciden, la página omite el resaltado. La reproducción usa velocidad 0,9 y conserva el tono de voz.

Cada sección tiene un botón «Cómo jugar» junto al título. Las instrucciones visibles y narradas provienen de `section-help.js`; después de editarlas, reconstruir el catálogo y generar las claves `help-*` afectadas. Al cerrar las instrucciones se detiene su audio.

Los modales «Cómo jugar» resaltan el título y cada paso según las marcas de `help-timings.js`. Regenerarlas con `--scope help` cuando cambien sus grabaciones. El seguimiento desplaza solo el contenido del modal y al cerrarlo se limpia el resaltado.
