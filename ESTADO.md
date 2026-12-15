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
- **Música de fondo apta para niños** (`js/musica.js`): Melodías alegres de xilófono, bajo suave, acordes cálidos y pulso ligero diferenciadas para cada nivel (**Día del Deporte**, **Día de Colegio** y **Día de Excursión**), respetando intactos los efectos de sonido.
- Pantalla de derrota `«Has caído»` con botón `Reintentar` en el nivel activo.

## Cambios recientes
- Reemplazado por completo el decorado del tercer nivel (**Día de Excursión**) en `js/escena.js` mediante `grupoExcursion` y `grupoDecoradoExcursion` para que en lugar del patio de un colegio sea una montaña con tonos más verdes (pradera alpina verde, sendero, valla de montaña, rocas musgosas, cordilleras y pinos verdes), dejando intactos controles, cámara, personaje, reglas, alimentos, música, efectos y puerta.

## Decisiones tomadas
- **Escenario propio para el Nivel 3 (`grupoExcursion`)**: Se separó por completo de `grupoColegio` para eliminar el suelo, líneas de pista, canastas y muro de ladrillo escolar en **Día de Excursión**, conservando exactamente las mismas dimensiones, colisiones del perímetro, plataformas y puerta.
- **Montañas visibles dentro del encuadre ortográfico**: Se colocó una primera línea de cumbres y estribaciones verdes justo detrás del perímetro norte y oeste (`z ≈ -14..-17`, `x ≈ -20..-23`) además de cumbres más altas detrás, de modo que la montaña verde aparezca en el fondo desde el arranque y al avanzar hacia la puerta.
- **Módulo independiente (`js/musica.js`)**: La música de fondo se sintetiza con Web Audio API en un grafo separado de `js/sonido.js`, con volumen equilibrado y desbloqueo automático tras la primera pulsación o clic del jugador (para cumplir las políticas de autoplay del navegador).
- **Salto exclusivo del nivel 3 (`Espacio`)**: Aprovecha la devolución de llamada ya existente en `js/controles.js` sin modificar ese archivo ni alterar los niveles 1 y 2.
- **Plataformas con colisión lateral y aterrizaje superior**: En `js/escena.js` las plataformas bloquean al personaje si intenta atravesarlas sin saltar y permiten subirse encima al saltar con `Espacio`.

## Errores conocidos
- Ninguno detectado tras las pruebas de compilación, sintaxis y linter.

## Siguiente paso
- Probar en la vista previa completar **Día del deporte** y **Día de colegio** (comprobando que el nivel 2 sigue mostrando el patio de colegio) y entrar en **Día de excursión** para verificar que el decorado ya no es el patio del colegio sino una montaña con tonos más verdes, y que controles, cámara, personaje, reglas, alimentos, plataformas y puerta siguen igual.
