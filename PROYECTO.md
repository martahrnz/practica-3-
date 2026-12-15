# PROYECTO — Foody (Versión 1)

## Características implementadas
- **Género y sala única**: RPG de acción isométrico 3D ambientado en un campo de fútbol («Día del Deporte»).
- **Escenario y cámara**:
  - Campo de césped con franjas segadas, líneas reglamentarias, 2 porterías con red y colisión sólida, 5 pelotas de fútbol, gradas/vallas perimetrales, torres de focos y árboles alrededor.
  - Puerta norte que permanece cerrada hasta reunir todas las provisiones requeridas.
  - Cámara ortográfica isométrica con seguimiento suave al personaje.
- **Personaje y controles**:
  - Héroe construido con formas básicas compuestas, con animación de brazos y piernas al caminar y arco de ataque cuerpo a cuerpo.
  - Movimiento con `WASD` o flechas; ataque con `Espacio`.
  - 100 puntos de vida con barra visible en la interfaz.
- **Esqueletos (3)**:
  - Patrullan sus rutas; si el héroe entra en su radio de visión (`6.5`), pasan a perseguirlo.
  - A distancia de ataque (`1.7`), golpean cada `1.0 s` restando `1` punto de vida.
  - Si el héroe se aleja más del doble del radio de visión (`13.0`), vuelven a patrullar.
  - Tras recibir `3` golpes del héroe, desaparecen.
- **Alimentos, peligros y objetivo**:
  - Provisiones en el campo: `2` botellas de agua, `1` pollo, `1` refresco, `2` manas y `1` pan.
  - El refresco cura `+50` puntos de vida una sola vez si el héroe tiene menos de `30` de vida al recogerlo.
  - Chocolates y yogures caen del cielo con sombra de aviso; no pueden atravesarse y restan `-10` de vida cada vez que tocan al héroe.
  - Al llegar a la puerta con todas las provisiones: `«¡Has superado el día del deporte!»`. Si faltan provisiones, no ocurre nada.
  - Si la vida llega a `0`: `«Has caído»` y botón **Reintentar**.

## Tecnologías
- HTML5, CSS3 y JavaScript con **módulos ES nativos**.
- **Three.js `0.170.0`** cargado desde CDN (`cdn.jsdelivr.net`) mediante `<script type="importmap">`.
- Audio de efectos 100% procedural mediante Web Audio API (`js/sonido.js`).

## Estructura del proyecto
```text
index.html
css/
  estilos.css
assets/
  favicon.svg
js/
  config.js       # Parámetros ajustables (velocidades, vida, daño, distancias, cantidades)
  escena.js       # Escena 3D, cámara isométrica, luces, campo, porterías, pelotas y puerta
  jugador.js      # Modelo 3D del héroe, movimiento, animaciones, vida y ataque
  esqueletos.js   # 3 esqueletos con máquina de estados (patrulla / persecución) y combate
  alimentos.js    # Provisiones recolectables, peligros que caen del cielo y colisiones
  controles.js    # Entrada de teclado (WASD / Flechas / Espacio)
  interfaz.js     # HUD de vida, contadores de provisiones y pantallas de victoria/derrota
  sonido.js       # Efectos de sonido procedurales con Web Audio API
  main.js         # Bucle principal, coordinación de sistemas y reinicio
PROYECTO.md
ESTADO.md
```

## Reglas técnicas del proyecto
1. HTML, CSS y JavaScript con módulos ES. Three.js para el 3D cargado desde CDN con import map y versión fija (`0.170.0`).
2. Sitio web estático compatible con GitHub Pages (rutas relativas en `index.html`: `css/estilos.css`, `js/main.js`, `assets/favicon.svg`), sin React, TypeScript, npm, servidor ni compilación en el código del juego.
3. Código organizado en archivos separados dentro de `js/` según responsabilidad.
4. Todos los valores ajustables centralizados en `js/config.js`.
5. Sin claves de API ni llamadas a Gemini dentro del juego.
6. Sin sistemas no solicitados (sin inventario, diálogos ni niveles adicionales).
