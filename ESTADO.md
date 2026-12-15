# ESTADO — Foody (Versión 1)

## Qué funciona
- Escenario completo del campo de fútbol en 3D con cámara ortográfica isométrica que sigue al personaje.
- Héroe articulado con movimiento (`WASD` / `Flechas`), animación de brazos y piernas al caminar y barra de vida que empieza en `50 / 100` (máximo `100`).
- Colisión sólida contra porterías, vallas perimetrales, puerta cerrada, pelotas y alimentos (no se atraviesan).
- Recolección de `2` botellas de agua, `1` pollo, `1` refresco y `1` pan reflejada en tiempo real en el HUD:
  - Al tocar pollo (`1`), agua (`2`) o pan (`1`) dentro del límite pedido: si la vida no está completa (`< 100`), recupera `10` puntos (sin superar `100`); si la vida ya está completa (`100`), no suma ni resta vida.
  - Si se tocan estos alimentos en mayor número (superando `2` aguas, `1` pollo o `1` pan, gracias a las provisiones adicionales que caen en la sala): pierde `10` puntos la primera vez, `20` la segunda, `30` la tercera y así sucesivamente.
- Chocolates y yogures cayendo del cielo que restan `-10` vida cada vez que tocan al héroe.
- **5 hamburguesas** que caen repartidas en el tiempo (`1` cada `3.3 s` tras `1.6 s`); restan `-10` vida y cada una solo se usa una vez.
- **3 refrescos** que caen repartidos en el tiempo (`1` cada `4.2 s` tras `2.0 s`):
  - Al tocar el primero (necesario en la barra de alimentos): suma `+10` de vida (sin superar `100`), o `+50` si la salud es inferior a `30`.
  - Si se toca un segundo refresco o siguientes: resta `-10` la primera vez, `-20` la segunda y así sucesivamente.
- Puerta que se desbloquea únicamente al reunir todas las provisiones (`2` agua, `1` pollo, `1` refresco, `1` pan), mostrando `«¡Has superado el día del deporte!»`.
- Pantalla de derrota `«Has caído»` con botón `Reintentar` funcional.

## Cambios recientes
- Actualizada la puntuación de los refrescos en `js/config.js` y `js/alimentos.js`: el refresco necesario en la barra suma `+10` de vida (o `+50` si la salud es `< 30`) y tocar refrescos adicionales resta `-10` la primera vez, `-20` la segunda, etc.
- Actualizada la barra inferior del HUD en `index.html` para mostrar `Esquiva chocolates, yogures y hamburguesas`.
- Añadido en `js/config.js` y `js/alimentos.js` el sistema `consumoBarra` (`+10` de curación al recoger `agua`, `pollo` o `pan` si la vida no está completa, sin efecto si ya está en `100`, y penalización creciente `-10`, `-20`, `-30`... al superar las cantidades de la barra).

## Decisiones tomadas
- **Puente de vista previa en `vite.config.ts`**: Para permitir la vista previa inmediata en este entorno sin alterar la naturaleza 100% estática del juego (`index.html` + `css/` + `js/` + `importmap` CDN), `vite.config.ts` sirve `/js/*`, `/css/*` y `/assets/*` directamente como archivos estáticos y deja `three` como externo en el build.
- **Contadores independientes de exceso (`excesosRefresco` y `excesosConsumoBarra`)**: Los excesos de refresco usan su propio contador (`excesosRefresco`) para que el segundo refresco siempre reste `-10`, el tercero `-20`, etc., sin alterar la lógica del resto de alimentos.

## Errores conocidos
- Ninguno detectado tras las pruebas de compilación y verificación de sintaxis.

## Siguiente paso
- Probar en la vista previa los dos escenarios del refresco: recoger el primer refresco con salud `>= 30` (`+10`) y con salud `< 30` (`+50`), y recoger el segundo y tercer refresco (`-10` y `-20`) verificando que la barra de vida se actualiza en cada caso.
