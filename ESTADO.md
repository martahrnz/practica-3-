# ESTADO — Foody (Versión 3 niveles)

## Qué funciona
- **Nivel 1 — «Día del Deporte»**:
  - Campo de fútbol 3D soleado estilo dibujo animado (césped de franjas, porterías rojas y blancas, valla metálica, paseo crema, árboles frondosos y edificios pastel al fondo) con cámara ortográfica isométrica.
  - Héroe 3D estilizado según el referente bebé vestido de deporte (`50 / 100` vida inicial, máximo `100`).
  - **Mecánica de fútbol (`ENTER`)**: Al acercarse a cualquiera de los `5` balones del estadio aparece un aro dorado en el césped y al pulsar **`Enter`** Foody realiza una animación de patada y chuta el balón con sonido de golpeo, trayectoria parabólica, giro, sombra dinámica y rebotes contra vallas, postes y red. Si el balón entra en cualquiera de las dos porterías se reproduce un **sonido de aplausos**, aparece el aviso `«¡GOOOL! ¡Has conseguido 10 puntos extra de energía!»` y Foody suma **`+10` puntos de energía** (una sola vez por nivel y sin superar `100`). Al superar el nivel 1, **Día de Colegio** arranca con la energía final que tuviera Foody (incluyendo esos `+10` puntos si marcó).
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
  - Mismo personaje, misma cámara, mismas reglas, mismos alimentos y misma puerta, pero rediseñado con una **ambientación de montaña diferenciada** (`js/montana_excursion.js`): grandes montañas y picos con cimas nevadas, cascada animada cayendo sobre una poza con espuma, caminos de tierra y senderos alpinos entre dos orillas, rocas de distintos tamaños, pinos de alta montaña, arbustos con flores y señalización de rutas de senderismo (`PUENTE ↑ / LAGO ALPINO`, `PUERTA ↑ / CUMBRE`, `← ROCAS / RUTA OESTE`).
  - Incorpora un **puente tibetano colgante** sobre un **lago alpino turquesa animado**, construido con torres de anclaje en piedra y madera, tirantes diagonales, cuerdas laterales en catenaria, cables verticales de sujeción y 15 tablones de madera con **balanceo continuo**, transitable caminando y saltando (`Espacio`). Las antiguas plataformas flotantes de colores se sustituyeron por terrazas naturales de roca/tierra, pasos de piedra e islas rocosas asentadas en el suelo o en el lecho del lago.
  - Si Foody cae al lago, pierde **`20` puntos de energía** (mostrando aviso y actualizando la barra) y **reaparece en el último punto seguro en tierra firme** sin perder ninguno de los alimentos ya recogidos.
  - Provisiones exigidas: `1` galletas, `3` botellas de agua, `1` bocadillo y `1` plátano (colocados sobre las terrazas, islas rocosas y el puente tibetano, con refuerzos que caen del cielo), manteniendo las mismas normas de `+10` curación hasta `100`, penalizaciones crecientes (`-10, -20, -30...`) en excesos y `-10` al tocar chocolates o hamburguesas.
  - Al reunir todas las provisiones del nivel 3 y cruzar la puerta abierta: `«¡Has superado el día de excursión!»`.
- **Introducción narrativa 3D en escena (Foody y Nutribuddy)** (`js/intro.js`, `js/nutribuddy3d.js`, `css/estilos.css`, `js/main.js`):
  - Se desarrolla directamente dentro del estadio 3D sin ventanas emergentes ni paneles a pantalla completa, una sola vez al iniciar una nueva partida.
  - **Foody 3D** aparece físicamente contando su historia con bocadillos flotantes sobre su cabeza (ha comido sin pensar en los alimentos ni en las cantidades, perdió gran parte de su energía y parte con `50 / 100`), con animaciones de balanceo y salto.
  - A continuación entra **Nutribuddy 3D** dando saltos para conversar junto a Foody (que gira para escucharle atentamente). Nutribuddy explica todas las normas (solo esquivar, `+10` por alimento adecuado, penalización progresiva `-10, -20, -30…`, regla del refresco `1` vez por nivel / `+50` con menos de `30` de energía y `+10` si tiene `30+`, y recoger todas las provisiones para cruzar la puerta) y los controles (`WASD`/Flechas y `Espacio`).
  - Al despedirse y marcharse Nutribuddy, arranca automáticamente la llegada en autobús del primer nivel.
- **Escena de llegada en autobús al inicio de los tres niveles** (`js/autobus.js`, `js/main.js`, `index.html`, `css/estilos.css`):
  - Antes de comenzar **Día del Deporte** (autobús azul/blanco · parada `ESTADIO`), **Día de Colegio** (autobús amarillo escolar · parada `COLEGIO`) y **Día de Excursión** (autobús verde bosque con portaequipajes · parada `MONTAÑA`), un autobús 3D entra en pantalla con ruedas giratorias y se detiene en la parada del inicio del nivel.
  - Se abre la puerta hacia el exterior, **Foody baja del autobús** hasta el suelo, el autobús cierra la puerta y se marcha de la escena mientras Foody camina a su posición inicial (`0, 0, 5.5`) y comienza el nivel con control total.
- **Ciclo de día y noche** (`CONFIG.cicloDiaNoche`, `js/escena.js` y `js/main.js`):
  - El sol recorre el cielo de forma continua (`48 s` por ciclo completo, arrancando a plena luz del día) cambiando de color entre amanecer, mediodía, atardecer dorado/naranja y noche azulada con luz de luna.
  - Al anochecer se encienden automáticamente `6` **farolas** cálidas en **Día del Deporte** y **Día de Colegio**, y se encienden `6` **braseros** de fuego parpadeante junto con `42` **luciérnagas** flotantes y titilantes en **Día de Excursión**.
- **Música de fondo apta para niños** (`js/musica.js`): Melodías alegres de xilófono, bajo suave, acordes cálidos y pulso ligero diferenciadas para cada nivel (**Día del Deporte**, **Día de Colegio** y **Día de Excursión**), respetando intactos los efectos de sonido.
- **Iconos reales del menú de objetivos** (`js/interfaz.js`, `css/estilos.css`):
  - Sustituidos los cuadrados de color genéricos del panel **Provisiones** por `11` iconos SVG ilustrados que reproducen las formas y colores exactos de los modelos 3D (`agua`, `pollo`, `refresco`, `pan`, `yogur`, `legumbre`, `zanahoria`, `manzana`, `galletas`, `bocadillo` y `platano`).
  - Cada nivel muestra únicamente sus iconos y contadores, y al completar un objetivo aparece un tic verde sobre el icono junto al resaltado existente.
- **Pantalla de derrota** `«Has caído»` con botón `Reintentar` en el nivel activo.

## Cambios recientes
- Añadida la indicación visual contextual del balón en **Día del Deporte** (`index.html`, `css/estilos.css`, `js/interfaz.js`, `js/escena.js`, `js/main.js`):
  - Cuando Foody se acerca a un balón dentro del alcance de disparo aparece automáticamente sobre la barra inferior (sin tapar al personaje) el mensaje **«¡Hay un balón! Pulsa ENTER para chutarlo e intenta marcar un gol»** con un icono de balón y una tecla visual **`ENTER ↵`** destacada en amarillo.
  - Desaparece al alejarse del balón o justo tras chutarlo (`avisoSuprimido`), y vuelve a mostrarse si Foody se acerca de nuevo a un balón que aún pueda chutar.
  - No se han tocado la mecánica de disparo, el bonus de `+10` de energía, los controles ni los otros dos niveles.

## Decisiones tomadas
- **Indicación situada sobre la barra inferior (`.aviso-balon`)**: Colocada en `bottom: 62px` (`82px` en móvil) con `pointer-events: none` para no tapar a Foody ni interferir con el HUD superior o los avisos de gol/vida.
- **Supresión tras el disparo por balón (`avisoSuprimido`)**: Oculta el aviso al chutar inmediatamente y lo reactiva en cuanto Foody se aleja del balón chutado (`distanciaChute + 0.35`) o el balón sale de rango y vuelve a acercarse a uno que no esté dentro de la portería.
- **Disparo con `ENTER` solo en Nivel 1 (`onChutar`)**: Reutiliza `js/controles.js` sin alterar `WASD`/Flechas ni `Space`, y solo se activa durante `'jugando'` en `'deporte'` para no interferir con la introducción narrativa ni con los otros niveles.
- **Bonus único y arrastre de energía al Nivel 2 (`golMarcadoNivel1`, `vidaEntradaNivel2`)**: Garantiza que repetir disparos o marcar varios goles nunca sume puntos extra, que la energía nunca supere `100` (`jugador.curar`) y que **Día de Colegio** herede exactamente la energía con la que Foody terminó **Día del Deporte** (reiniciando ambos valores al volver a jugar desde el nivel 1).
- **Física e interacción real con las porterías (`actualizarBalonesDeporte`)**: Los balones usan las dimensiones exactas de `CONFIG.escenario.porterias` (`anchoBoca`, `profundidad`, `altura`, `radioPoste`), permitiendo rebotar en postes/vallas y entrar en la red trasera para registrar el gol de forma fiable.
- **Módulo dedicado de montaña (`js/montana_excursion.js`)**: Separa el entorno alpino, el lago, la cascada y el puente tibetano para mantener los niveles 1 y 2 intactos y facilitar ajustes visuales futuros.
- **Superficies transitables sin escalón en el puente (`altura: 0.32`)**: Como `resolverColisionesEstaticas` permite caminar sobre superficies cuando `y >= altura - 0.35`, el puente y los pasos de piedra resultan transitables directamente desde las orillas, mientras las islas y terrazas rocosas (`0.52` y `0.62`) invitan a saltar con `Espacio`.
- **Terrazas sur despejadas para el autobús (`z = 7.6`)**: Mantiene libre el carril `z = 5.0` del autobús verde en **Día de Excursión** y el camino de tierra hacia el puente tibetano.
- **Reaparición segura en el lago (`ultimoPuntoSeguro`)**: Guarda la última posición firme de Foody en la orilla norte o sur (`|z| >= 3.9 && y <= 0.08`), aplica `-20` de energía con breve invulnerabilidad (`0.85 s`) y conserva intactos todos los alimentos recolectados.
- **Sin pelotas de musgo dentro del agua (`|z| < 3.6`)**: Filtradas para no dejar objetos decorativos flotando sobre el lago ni obstruyendo el puente tibetano.
- **Iconos SVG integrados sin dependencias externas (`ICONOS_ALIMENTOS`)**: Usan las mismas paletas y siluetas que las mallas 3D de `js/alimentos.js` y evitan IDs duplicados de gradientes, asegurando nitidez en cualquier pantalla y tamaño compacto (`34×34 px` en escritorio y `28×28 px` en móvil).
- **Nutribuddy 3D (`js/nutribuddy3d.js`)**: Modelo compuesto proceduralmente (perfil `LatheGeometry`, cinta deportiva, hoja, silbato, ojos y extremidades articuladas) coherente con la estética cartoon de Foody y sin archivos externos.
- **Bocadillos proyectados en pantalla (`Vector3.project(camera)`)**: Siguen dinámicamente la cabeza de Foody o de Nutribuddy dentro de los límites de la pantalla y mantienen visible todo el escenario 3D sin taparlo con modales.
- **Bloqueo limpio por estados (`'intro'` y `'bus'`)**: Mientras se reproducen la conversación o la llegada del autobús, no caen alimentos, no avanza el ciclo día/noche y los controles permanecen desactivados; la introducción no se repite al reiniciar ni cambiar de nivel, y el autobús se reproduce al entrar en cada uno de los tres niveles.
- **Luces nocturnas compartidas (`lucesNocturnas`)**: Se reutilizan `4` `THREE.PointLight` en la escena principal recolocándolas y recoloreándolas al cambiar de nivel, evitando compilar `12` luces simultáneas en el shader WebGL y manteniendo el rendimiento fluido.
- **Ubicación despejada de farolas y braseros**: Todos los soportes se sitúan fuera del terreno jugable y de la línea de la puerta, dejando intactas colisiones, alimentos, porterías, bancos, pinos y rocas.
- **Módulo independiente (`js/musica.js`)**: La música de fondo se sintetiza con Web Audio API en un grafo separado de `js/sonido.js`, con volumen equilibrado y desbloqueo automático tras la primera pulsación o clic del jugador (para cumplir las políticas de autoplay del navegador).
- **Salto exclusivo del nivel 3 (`Espacio`)**: Aprovecha la devolución de llamada ya existente en `js/controles.js` sin modificar ese archivo ni alterar los niveles 1 y 2.

## Errores conocidos
- Ninguno detectado tras las pruebas de compilación, sintaxis y linter.

## Siguiente paso
- Probar en **Día del Deporte**: acercarse a un balón para comprobar que aparece el aviso **«¡Hay un balón! Pulsa ENTER para chutarlo e intenta marcar un gol»** con la tecla visual **`ENTER ↵`** sin tapar a Foody, alejarse para ver que desaparece, pulsar **ENTER** para comprobar que desaparece al chutar, y volver a acercarse al balón (fuera de la portería) para confirmar que vuelve a mostrarse; verificar también que en los niveles 2 y 3 nunca aparece.
