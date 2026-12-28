# Tarea automática: reels de Paco

Esta tarea se ejecuta cada día a las 10:17 (Europe/Madrid) en una sesión nueva. Lee este archivo entero antes de hacer nada. Antes de escribir cualquier guion, lee también `tarea/GUIA-AUDIENCIA.md`: tiene las reglas sacadas de los datos reales de la cuenta y son obligatorias.

## Reglas fijas de publicación (cuenta Instagram cosas.de.paco)
- Metricool, marca blogId `7780607`, zona `Europe/Madrid`, Instagram tipo `REEL`, `showReelOnFeed: true`, `autoPublish: true`.
- Hora: 10:00 Madrid. Días alternos (un día de publicación y uno de descanso), salvo en Adviento: del 1 al 24 de diciembre de 2026 se publica un reel cada día (decisión de Sergio, 29 nov). Después del 24 se vuelve a días alternos. Las fechas están en `calendario.json`.
- Portada siempre: `videoCoverMilliseconds` en el momento de más tensión, con la cara de Paco grande y el rótulo del planteamiento visible (nunca 0).
- Texto en castellano de España, 2-3 líneas: empieza por la situación en una línea (sin desvelar el giro) y acaba con un «Mándaselo a…» concreto (ver GUIA-AUDIENCIA.md). Exactamente 5 hashtags: 1-2 de formato (#animacionespañol #humoranimado), 2 del tema concreto, y #cosasdepaco. Nada de #fyp ni #viral.
- Vídeo: URL raw pública del repo, `https://raw.githubusercontent.com/Cosas-de-Paco/paco-reels/main/videos/<archivo>.mp4` (Metricool la acepta y copia el vídeo; comprobado el 2026-11-18).

## Adviento (1-24 dic 2026): un reel diario
- Cada fecha de diciembre en `calendario.json` trae `adviento` (día), `tema` e `idea`: están aprobados, úsalos sin elegir otro. Adapta el guion de la idea a las reglas de GUIA-AUDIENCIA.md.
- Primer rótulo (t = 0): empieza por «N de diciembre:» y plantea la situación, p. ej. «2 de diciembre:\ntoca poner las *luces*».
- Llama a `advBadge(g, e, N, t)` de `fuente/lemo/paco80.js` en cada fotograma: es la ventanita del calendario con el día, arriba a la derecha.
- Hashtags: #animacionespañol #humoranimado + 2 del tema (uno puede ser #navidad) + #cosasdepaco.
- Ejemplo en el estilo actual: `fuente/lemo/turron-prueba.js` (prueba de 12,5 s del tema del 8 dic; el reel de verdad debe durar 35-42 s, con 5-6 escenas).
- Si una fecha de Adviento ya está programada en Metricool (la hacen a veces a mano desde el proyecto), no produzcas: marca el calendario si hace falta y sigue.

## Qué hacer en cada ejecución
Hoy = fecha actual en Madrid.

0. Comprueba que tienes las herramientas de Metricool (mcp__Metricool_Social_Media_Management__*, búscalas con ToolSearch) haciendo un getScheduledPosts de los próximos 3 días. Si no están, termina con: "FALLO: la tarea de reels no tiene acceso a Metricool. Revisa los conectores del proyecto."

1. Si no existe `/home/user/paco-reels`, adjunta el repo `Cosas-de-Paco/paco-reels` (add_repo) y clónalo. Haz `git pull`.
2. Comprobar publicación de hoy: si en `calendario.json` hay un reel con fecha de hoy y estado `programado`, consulta Metricool (getScheduledPosts de hoy; si ya no aparece como pendiente, se ha publicado). Marca el estado `publicado` (o `fallo` si sigue pendiente con error) y apúntalo para la notificación final.
3. Producir: si hoy es exactamente 2 días antes de la siguiente fecha `libre` de `calendario.json`, crea el reel para esa fecha:
   - Antes, mira en Metricool si esa fecha ya tiene algo programado a las 10:00. Si lo tiene, no produzcas y avísalo en la notificación.
   - Saca las métricas de los últimos 30 días como dice la sección final de `GUIA-AUDIENCIA.md` y rellena su tabla con los reels que lleven 3 días o más publicados.
   - Si la fecha `libre` de `calendario.json` trae `tema` (y quizá `intro`), ese tema ya está aprobado por Sergio: úsalo sin elegir otro. Si trae `intro`, esa escena es el arranque aprobado: cópiala como base de `<tema>.html`, no cambies sus primeros segundos y continúa la historia desde donde acaba (su sonido está en `fuente/sfx_<nombre>.py`). Si no trae tema:
   - Elige tema nuevo según `temas.md` y `GUIA-AUDIENCIA.md` (nunca repetir uno hecho; frustración universal; temas de fecha solo el mismo día o el anterior). Humor cotidiano, situación reconocible, giro final, Paco protagonista. Nunca sagas ni partes.
   - Guion de 35-42 s, 5-6 escenas, con rótulos caption2 (solo resalta palabras sueltas: `*79€*`, no `*79 €*`). El primer rótulo sale en t = 0 y plantea la situación; en los 2 primeros segundos ya pasa algo.
   - Estilo (desde el reel del 8 dic 2026, decisión de Sergio del 5 dic): **80s Cel Anime de Lemo-Opuscar**, como la prueba `fuente/lemo/turron-prueba.js`. Paco y los personajes son los mismos (mismos rasgos), dibujados en cel de sombras duras, sobre fondos pintados aerografiados, luces que brillan (canvas emisivo + bloom) y pasada de cinta VHS/CRT. Ya no se usa la base anterior (common.js, hd.js, body2.js, p20.js...) ni `adv.js`.
   - Librería: si no existe `~/lemo-opuscar`, `git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar`; después `sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh deps` (unos minutos; solo el nivel core, sin voz ni música). Si la sesión tiene el skill `lemo-opuscar:lemo-opuscar`, su `scripts/setup.sh` hace lo mismo. Lee `~/lemo-opuscar/styles/cel-anime-80s/STYLE.md` (gramática del estilo: personajes a 12 fps, gestos a 8 fps, mover la luz y no el dibujo, impact frames, cortes secos). Nada de crédito ni marca de LemoLab en el vídeo.
   - Animación: copia `fuente/lemo/` a un directorio de trabajo. `paco80.js` trae todo lo reutilizable: `paco()` (expresiones `flat`, `tense`, `shock`; `px/py` mirada, `blink`, `lid`, `brow`, `browUp`, `sweat`, `glint`, `colour`), `pacoHand`, `granHand`, `turron`, `plate`, `salonPlate()` (salón navideño pintado), `bokeh`, `advBadge` (ventanita de Adviento), `caption` (rótulos del canal con *palabra* resaltada), la paleta `C` y ayudas (`seg`, `ss`, `eo`, `twos`, `threes`). Escribe tu escena en `<tema>.js` partiendo de `turron-prueba.js` (mismo esqueleto: planos como funciones, `render(t)`, `window.DUR`, `window.TEXTS`, `window.READY`). Atrezo y personajes nuevos (mamá, la abuela entera, el cuñado, fondos nuevos) van en tu `<tema>.js` o en un `props<N>.js`, con `cel()` de `cel.js` y el mismo modelo de color; al terminar, pasa a `paco80.js` lo que sirva para otros reels. Sin título ni iris: el vídeo empieza ya en la escena, el primer rótulo sale en t = 0 y acaba en corte seco. Llama a `advBadge(g, e, N, t)` en cada fotograma durante el Adviento.
   - Materiales (decisión de Sergio del 28 dic 2026, obligatorio desde el reel 48): encima del 80s Cel se aplican relieve con normal maps, ruido procedural, translucidez de piel (subsurface scattering) y partículas. Ejemplo completo: `fuente/lemo/prueba.js` (`?fx=0` lo pinta sin materiales, para comparar). Cómo:
     - `const mat = makeMat()` de `mat.js`. Cada personaje u objeto con volumen se dibuja en una capa transparente (`const [lc, l] = canvas(W, H)`, `l.clearRect` en cada plano) y se pinta con `mat.layer(g, e, lc, { light, origin: [x, y], scale: s, amb, back, backK, backDir, sss, spec })`. `origin`/`scale` = posición y escala del personaje (el ruido va pegado a él). `light = { x, y, z, col, k }` es la luz principal del plano en píxeles de lienzo; ponla donde esté la fuente que se ve (lámpara, ventana, tele, bengala) y muévela si la fuente se mueve, `k` entre 0,8 y 1,2. `back`/`backK`/`backDir` = luz detrás del personaje (ventana, árbol, farola): enciende las orejas y el borde de la cara. Objetos sin piel: `sss: 0, skin: ['#000001','#000001','#000001']`; cerámica o cristal `spec: 1.3, shine: 60`.
     - Fondo pintado: `g.drawImage(mat.plate(bgC, { light }), 0, 0)` en cada fotograma (da yeso, grano y la luz que se mueve).
     - Partículas de `particles.js`, siempre que haya motivo en la escena: `dust` (polvo en el haz de una lámpara o ventana, con `beam(x, y)`), `steam` (vapor de comida, café, ducha; humo), `sparks` (bengala, chispazo, cortocircuito), `embers` (velas, chimenea). Son funciones puras de `t`.
     - Revisa en la hoja de fotogramas que la piel siga rosada (si se ve amarilla o blanca, baja `k`) y que no haya halos raros. El render tarda el doble (~15 s por segundo de vídeo).
   - Comprueba: desde `~/lemo-opuscar`, `node core/render/still.mjs <dir> 0 1 2 6 10 ... --size 1080x1920 --q s=<tema>.js` (0, 1 y 2 s siempre, y un instante por escena) y `.venv/bin/python core/render/sheet.py hoja.jpg <dir>/stills/t_*.jpg --cols 4 --w 360`; mira la hoja (Read de la imagen). Revisa que en 0, 1 y 2 s se entienda la situación sin sonido, que no haya errores de consola, caras o manos rotas, textos tapados ni personajes delante de la mesa cuando deben estar detrás. Corrige y repite.
   - Render: sonido en un `sfx_<tema>.py` como `sfx_turron_prueba.py` (recibe la ruta del wav; fija dentro `D` = duración del vídeo) y luego `sh build.sh <tema>.js sfx_<tema>.py /home/user/paco-reels/videos/reel<N>-<slug>.mp4` (24 fps; ~15 s de render por segundo de vídeo con los materiales). Debe quedar < 15 MB.
   - Portada: extrae el fotograma elegido a `portadas/portada-reel<N>.jpg`.
   - Escribe `videos/reel<N>-<slug>.md` con portada, fecha, texto de publicación y guion (mismo formato que reel23-black-friday.md).
   - Copia `<tema>.js`, el `props<N>.js` si lo hay, el `sfx_<tema>.py` y el `paco80.js` actualizado a `fuente/lemo/`. Añade el tema a `temas.md`. Actualiza `calendario.json` (número, slug, tema, portada_ms, estado `programado`).
   - Commit y `git push origin main`. Comprueba con curl que la URL raw devuelve 200 con el tamaño correcto.
   - Programa en Metricool con createScheduledPost (fecha 10:00 Madrid, media = URL raw, videoCoverMilliseconds, texto). Si falla, deja el estado `fallo` y explícalo en la notificación.
4. Si no hay nada que comprobar ni producir, termina con una sola línea: "Sin tareas hoy".

## Notificación final (lo último que escribes; llega al móvil de Sergio)
En castellano, corto, sin saludos. Ejemplos:
- "Reel 24 programado: «<tema>». Se publica el jueves 3 dic a las 10:00."
- "Publicado hoy a las 10:00: reel 24 «<tema>»."
Si hay fallo, empieza por el fallo y qué tiene que hacer Sergio.

## Numeración
El siguiente número es el mayor de `calendario.json` + 1 (los reels 1-23 ya existen).
