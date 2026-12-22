import * as THREE from 'three';
import { CONFIG } from './config.js';
import { crearEscena } from './escena.js';
import { crearJugador } from './jugador.js';
import { crearSistemaAlimentos } from './alimentos.js';
import { crearControles } from './controles.js';
import { crearInterfaz } from './interfaz.js';
import { Sonido } from './sonido.js';
import { crearMusicaFondo } from './musica.js';
import { crearIntro } from './intro.js';

const contenedor = document.getElementById('juego-contenedor');
const hudElemento = document.getElementById('hud');
const fallbackWebgl = document.getElementById('fallback-webgl');

let escena;
try {
  escena = crearEscena(contenedor);
} catch {
  fallbackWebgl.classList.remove('oculto');
  throw new Error('No se pudo inicializar WebGL');
}

const { renderer, scene, camera, isSoftwareGl, texturaSombra } = escena;

renderer.domElement.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

const jugador = crearJugador(scene, texturaSombra);
const sistemaAlimentos = crearSistemaAlimentos(scene, texturaSombra);
const musicaFondo = crearMusicaFondo();
const intro = crearIntro();

let estadoPartida = 'intro'; // 'intro' | 'jugando' | 'victoria' | 'derrota'
let nivelActualId = 'deporte';
let introMostrada = false;

const nombresAlimento = {
  agua: 'Botella de agua',
  pollo: 'Pollo',
  refresco: 'Refresco',
  pan: 'Pan',
  chocolate: 'Chocolate',
  yogur: 'Yogur',
  hamburguesa: 'Hamburguesa',
  legumbre: 'Legumbre',
  zanahoria: 'Zanahoria',
  manzana: 'Manzana',
  galletas: 'Galletas',
  bocadillo: 'Bocadillo',
  platano: 'Plátano',
};

const interfaz = crearInterfaz(
  () => {
    if (estadoPartida === 'victoria') {
      iniciarNivel('deporte');
    } else {
      iniciarNivel(nivelActualId);
    }
  },
  () => {
    iniciarNivel(nivelActualId === 'deporte' ? 'colegio' : 'excursion');
  }
);
const controles = crearControles(() => {
  if (estadoPartida === 'jugando' && nivelActualId === 'excursion') {
    jugador.saltar();
  }
});

function iniciarNivel(nivelId) {
  nivelActualId = CONFIG.niveles[nivelId] ? nivelId : 'deporte';
  const nivelConfig = CONFIG.niveles[nivelActualId];

  estadoPartida = 'jugando';
  hudElemento?.classList.remove('oculto');
  jugador.modelo.raiz.visible = true;
  escena.establecerEscenario(nivelConfig.escenario);
  interfaz.configurarNivel(nivelConfig);
  jugador.reiniciar();
  sistemaAlimentos.reiniciar(nivelActualId);
  musicaFondo.reproducirNivel(nivelActualId);
  controles.limpiar();
  escena.actualizarPuerta(false, 10);
  interfaz.ocultarFinal();
  interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
  interfaz.actualizarObjetivos(sistemaAlimentos.recolectados, false);

  // Recoloca la cámara de forma inmediata en el reinicio o cambio de nivel
  camera.position.set(
    jugador.estado.posicion.x + CONFIG.camara.offsetX,
    CONFIG.camara.offsetY,
    jugador.estado.posicion.z + CONFIG.camara.offsetZ
  );
  camera.lookAt(jugador.estado.posicion.x, 0, jugador.estado.posicion.z);
}

function iniciarConIntroduccion() {
  if (introMostrada) {
    iniciarNivel('deporte');
    return;
  }

  nivelActualId = 'deporte';
  estadoPartida = 'intro';
  escena.establecerEscenario(CONFIG.niveles.deporte.escenario);
  interfaz.configurarNivel(CONFIG.niveles.deporte);
  jugador.reiniciar();
  // Foody aparece en la posición inicial del primer nivel al terminar la explicación
  jugador.modelo.raiz.visible = false;
  sistemaAlimentos.reiniciar('deporte');
  controles.limpiar();
  escena.actualizarPuerta(false, 10);
  interfaz.ocultarFinal();
  interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
  interfaz.actualizarObjetivos(sistemaAlimentos.recolectados, false);
  hudElemento?.classList.add('oculto');

  camera.position.set(
    CONFIG.jugador.inicioX + CONFIG.camara.offsetX,
    CONFIG.camara.offsetY,
    CONFIG.jugador.inicioZ + CONFIG.camara.offsetZ
  );
  camera.lookAt(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);

  intro.mostrar(() => {
    introMostrada = true;
    iniciarNivel('deporte');
  });
}

iniciarConIntroduccion();

window.addEventListener('resize', () => {
  escena.actualizarTamano();
});

const _objetivoCamara = new THREE.Vector3();
const _reloj = new THREE.Clock();
let frameId = 0;

function comprobarPuerta() {
  if (!sistemaAlimentos.tieneTodosLosObjetivos()) {
    // Si no tiene todos los recursos requeridos, no pasa nada al llegar a la puerta
    return;
  }
  const p = CONFIG.escenario.puerta;
  const dist = Math.hypot(jugador.estado.posicion.x - p.x, jugador.estado.posicion.z - p.z);
  if (dist <= p.radioActivacion) {
    estadoPartida = 'victoria';
    controles.limpiar();
    musicaFondo.pausar();
    Sonido.victoria();
    const tieneSiguiente = nivelActualId === 'deporte' || nivelActualId === 'colegio';
    interfaz.mostrarVictoria(CONFIG.niveles[nivelActualId], tieneSiguiente);
  }
}

function comprobarDerrota() {
  if (jugador.estado.vida <= 0 && estadoPartida === 'jugando') {
    estadoPartida = 'derrota';
    controles.limpiar();
    musicaFondo.pausar();
    Sonido.derrota();
    interfaz.mostrarDerrota(CONFIG.niveles[nivelActualId]);
  }
}

function pasoJuego(dt) {
  interfaz.actualizar(dt);
  if (estadoPartida !== 'intro') {
    escena.actualizarCicloDiaNoche(dt);
  }

  const puertaDesbloqueada = sistemaAlimentos.tieneTodosLosObjetivos();
  escena.actualizarPuerta(puertaDesbloqueada, dt);

  if (estadoPartida === 'jugando') {
    const esExcursion = nivelActualId === 'excursion';
    jugador.actualizar(
      dt,
      controles.estado,
      escena.resolverColisionesEstaticas,
      esExcursion ? escena.obtenerAlturaSuelo : null
    );

    sistemaAlimentos.actualizar(
      dt,
      jugador,
      {
        onRecoger(tipo, curado) {
          if (curado > 0) {
            Sonido.curar();
            interfaz.mostrarAviso(`${nombresAlimento[tipo]} (+${curado} vida)`, 'cura');
          } else {
            Sonido.recoger();
            interfaz.mostrarAviso(`Recogido: ${nombresAlimento[tipo]}`);
          }
          interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
          interfaz.actualizarObjetivos(
            sistemaAlimentos.recolectados,
            sistemaAlimentos.tieneTodosLosObjetivos()
          );
        },
        onPeligro(tipo, perdido) {
          Sonido.dano();
          interfaz.mostrarAviso(`¡${nombresAlimento[tipo]}! -${perdido} vida`, 'dano');
          interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
          comprobarDerrota();
        },
      },
      esExcursion ? escena.obtenerAlturaPlataforma : null
    );

    // Asegura que cualquier empuje por comida respete porterías y vallas
    escena.resolverColisionesEstaticas(jugador.estado.posicion, jugador.estado.radio);

    comprobarPuerta();
  }

  // Seguimiento suave de cámara isométrica al personaje
  const camX = jugador.estado.posicion.x + CONFIG.camara.offsetX;
  const camY = CONFIG.camara.offsetY;
  const camZ = jugador.estado.posicion.z + CONFIG.camara.offsetZ;

  camera.position.x = THREE.MathUtils.damp(camera.position.x, camX, CONFIG.camara.suavizado, dt);
  camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, CONFIG.camara.suavizado, dt);
  camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, CONFIG.camara.suavizado, dt);

  _objetivoCamara.set(
    camera.position.x - CONFIG.camara.offsetX,
    0,
    camera.position.z - CONFIG.camara.offsetZ
  );
  camera.lookAt(_objetivoCamara);
}

function afterDraw(cb) {
  const gl = renderer.getContext();
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      frameId = window.setTimeout(poll, 5);
    } else {
      if (sync) gl.deleteSync(sync);
      frameId = window.setTimeout(cb, 80);
    }
  };
  frameId = window.setTimeout(poll, 5);
}

function tick() {
  const dt = Math.min(0.05, _reloj.getDelta());
  pasoJuego(dt);
  renderer.render(scene, camera);

  if (isSoftwareGl) {
    afterDraw(tick);
  } else {
    frameId = requestAnimationFrame(tick);
  }
}

if (!isSoftwareGl) {
  renderer.compile(scene, camera);
}

tick();

window.addEventListener('beforeunload', () => {
  cancelAnimationFrame(frameId);
  clearTimeout(frameId);
  musicaFondo.detener();
  renderer.dispose();
});
