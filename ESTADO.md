# ESTADO — Foody (Versión 3 niveles)

## Qué funciona
- **Nivel 1 — «Día del Deporte»**:
  - Campo de fútbol 3D soleado estilo dibujo animado (césped de franjas, porterías rojas y blancas, valla metálica, paseo crema, árboles frondosos y edificios pastel al fondo) con cámara ortográfica isométrica.
  - Héroe 3D estilizado según el referente bebé vestido de deporte (`50 / 100` vida inicial, máximo `100`).
  - Provisiones exigidas: `2` agua, `1` pollo, `1` refresco y `1` pan. Al reunirlas, la puerta se abre y al cruzarla se muestra `«¡Has superado el día del deporte!»` con acceso directo al nivel 2.
- **Nivel 2 — «Día de Colegio»**:
  - Se desbloquea y accede tras reunir todas las provisiones del nivel 1 y cruzar la puerta abierta.
  - Escenario **patio de colegio** (pavimento con pista pintada y rayuela, canastas de baloncesto, balones de baloncesto, muro escolar con verja, fachada del colegio con reloj y aulas, bancos y árboles).
  - Mismo personaje, mismos controles (`WASD` / `Flechas`), misma cámara y mismas normas de vida/exceso.
  - Provisiones exigidas: `2` botellas de agua, `1` yogur, `1` legumbre, `1` zanahoria y `1` manzana (`+10` vida al recogerlos si no está completa; `-10, -20, -30...` si se tocan en exceso).
  - Mayor frecuencia de alimentos de consumo puntual (`chocolate` y `hamburguesa`, `-10` vida) y caída más rápida en rachas seguidas de alimentos del mismo tipo para exigir memoria al jugador.
  - Al reunir todas las provisiones del nivel 2 y cruzar la puerta abierta: `«¡Has superado el día de colegio!»` con botón para avanzar al nivel 3.
- **Nivel 3 — «Día de Excursión»**:
  - Se desbloquea y accede tras reunir todas las provisiones del nivel 2 y cruzar la puerta abierta.
  - Mismo personaje, misma cámara, mismas reglas, mismos alimentos y misma puerta, pero sustituyendo por completo el patio del colegio por un **paisaje de montaña en tonos más verdes** (suelo de pradera alpina verde con sendero hacia la puerta, valla rústica de sendero sobre zócalo musgoso, rocas verdes, cordilleras escalonadas y pinos en tonos verdes bosque/abeto/musgo), manteniendo las **plataformas elevadas** y el salto con `Espacio`.
  - Provisiones exigidas: `1` galletas, `3` botellas de agua, `1` bocadillo y `1` plátano (colocados sobre las plataformas y con refuerzos que caen del cielo), manteniendo las mismas normas de `+10` curación hasta `100`, penalizaciones crecientes (`-10, -20, -30...`) en excesos y `-10` al tocar chocolates o hamburguesas.
  - Al reunir todas las provisiones del nivel 3 y cruzar la puerta abierta: `«¡Has superado el día de excursión!»`.
- **Introducción narrativa y guía Nutribuddy** (`js/intro.js`, `index.html`, `css/estilos.css`, `js/main.js`):
  - Aparece una sola vez al iniciar una nueva partida antes del nivel 1 (no se repite al reiniciar ni al avanzar entre niveles).
  - Presenta la historia de Foody (ha comido sin pensar en los alimentos ni en las cantidades, ha perdido gran parte de su energía y comienza con `50 / 100` puntos).
  - Da paso a **Nutribuddy**, que mediante bocadillos de texto breves y legibles explica todas las normas (solo esquivar, `+10` por alimento adecuado, penalización progresiva `-10, -20, -30…` por exceso, regla del refresco `1` vez por nivel / `+50` con menos de `30` de energía y `+10` si tiene `30+`, y reunir todas las provisiones para cruzar la puerta) y los controles (`WASD`/Flechas para moverse y `Espacio` para saltar).
  - Mientras dura la introducción, el jugador no puede controlar a Foody, los alimentos no caen y Foody permanece oculto; al terminar los ánimos finales de Nutribuddy, Foody aparece en la posición inicial del primer nivel y comienza la partida con normalidad.
- **Ciclo de día y noche** (`CONFIG.cicloDiaNoche`, `js/escena.js` y `js/main.js`):
  - El sol recorre el cielo de forma continua (`48 s` por ciclo completo, arrancando a plena luz del día) cambiando de color entre amanecer, mediodía, atardecer dorado/naranja y noche azulada con luz de luna.
  - Al anochecer se encienden automáticamente `6` **farolas** cálidas en **Día del Deporte** y **Día de Colegio**, y se encienden `6` **braseros** de fuego parpadeante junto con `42` **luciérnagas** flotantes y titilantes en **Día de Excursión**.
- **Música de fondo apta para niños** (`js/musica.js`): Melodías alegres de xilófono, bajo suave, acordes cálidos y pulso ligero diferenciadas para cada nivel (**Día del Deporte**, **Día de Colegio** y **Día de Excursión**), respetando intactos los efectos de sonido.
- Pantalla de derrota `«Has caído»` con botón `Reintentar` en el nivel activo.

## Cambios recientes
- Añadida la introducción narrativa antes del primer nivel con la historia de Foody (`50 / 100` de energía inicial) y los bocadillos de texto de **Nutribuddy** explicando las normas y los controles (`js/intro.js`, `index.html`, `css/estilos.css`, `js/main.js`). Los tres niveles, escenarios, alimentos, personajes, enemigos, cámara, colisiones, controles y reglas del juego se mantienen intactos.

## Decisiones tomadas
- **Módulo independiente (`js/intro.js`) con SVG propios**: Las ilustraciones vectoriales de Foody y Nutribuddy cargan al instante sin dependencias externas ni cambios en la escena 3D, y los bocadillos mantienen alto contraste y estética infantil acorde al campo soleado.
- **Bloqueo limpio mediante estado `'intro'`**: Durante la introducción, `estadoPartida = 'intro'` detiene el avance del ciclo día/noche, la caída de alimentos y el movimiento/salto; además `js/intro.js` captura `Enter`/`Espacio` y `ArrowLeft` en fase de captura para navegar los diálogos sin filtrar teclas al juego.
- **Aparición única por partida (`introMostrada`)**: Solo se muestra al cargar una nueva partida; ni al pulsar `Reintentar`, ni al avanzar de nivel, ni al volver a jugar tras ganar vuelve a aparecer.
- **Coherencia con la mecánica real del refresco**: Nutribuddy explica la regla de `1` refresco por nivel y `+50` con menos de `30` de energía, aclarando además que con `30+` suma `+10` si aún falta en la barra y que un exceso penaliza progresivamente, manteniendo intacto `js/alimentos.js` para no impedir completar el nivel 1 si el jugador no baja de `30`.
- **Luces nocturnas compartidas (`lucesNocturnas`)**: Se reutilizan `4` `THREE.PointLight` en la escena principal recolocándolas y recoloreándolas al cambiar de nivel, evitando compilar `12` luces simultáneas en el shader WebGL y manteniendo el rendimiento fluido.
- **Ubicación despejada de farolas y braseros**: Todos los soportes se sitúan fuera del terreno jugable y de la línea de la puerta, dejando intactas colisiones, alimentos, porterías, bancos, pinos y rocas.
- **Escenario propio para el Nivel 3 (`grupoExcursion`)**: Se separó por completo de `grupoColegio` para eliminar el suelo, líneas de pista, canastas y muro de ladrillo escolar en **Día de Excursión**, conservando exactamente las mismas dimensiones, colisiones del perímetro, plataformas y puerta.
- **Montañas visibles dentro del encuadre ortográfico**: Se colocó una primera línea de cumbres y estribaciones verdes justo detrás del perímetro norte y oeste (`z ≈ -14..-17`, `x ≈ -20..-23`) además de cumbres más altas detrás, de modo que la montaña verde aparezca en el fondo desde el arranque y al avanzar hacia la puerta.
- **Módulo independiente (`js/musica.js`)**: La música de fondo se sintetiza con Web Audio API en un grafo separado de `js/sonido.js`, con volumen equilibrado y desbloqueo automático tras la primera pulsación o clic del jugador (para cumplir las políticas de autoplay del navegador).
- **Salto exclusivo del nivel 3 (`Espacio`)**: Aprovecha la devolución de llamada ya existente en `js/controles.js` sin modificar ese archivo ni alterar los niveles 1 y 2.
- **Plataformas con colisión lateral y aterrizaje superior**: En `js/escena.js` las plataformas bloquean al personaje si intenta atravesarlas sin saltar y permiten subirse encima al saltar con `Espacio`.

## Errores conocidos
- Ninguno detectado tras las pruebas de compilación, sintaxis y linter.

## Siguiente paso
- Probar en la vista previa: abrir el juego desde cero y comprobar la historia de Foody (`50 / 100`), avanzar por todos los bocadillos de Nutribuddy (con ratón o `Enter`/`Espacio`), verificar que Foody no aparece ni se mueve durante la intro y aparece al pulsar `¡Comenzar aventura!`, y comprobar que al reiniciar un nivel o pasar al siguiente la introducción no vuelve a aparecer.
