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
import { crearNutribuddy3D } from './nutribuddy3d.js';
import { crearSistemaAutobus } from './autobus.js';

const contenedor = document.getElementById('juego-contenedor');
const hudElemento = document.getElementById('hud');
const avisoAutobus = document.getElementById('aviso-autobus');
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
const nutribuddy = crearNutribuddy3D(scene, texturaSombra);
const autobus = crearSistemaAutobus(scene, texturaSombra);
const intro = crearIntro(camera, jugador, nutribuddy);

let estadoPartida = 'intro'; // 'intro' | 'bus' | 'jugando' | 'victoria' | 'derrota'
let nivelActualId = 'deporte';
let introMostrada = false;
let golMarcadoNivel1 = false;
let vidaEntradaNivel2 = null;
const ultimoPuntoSeguro = { x: CONFIG.jugador.inicioX, z: CONFIG.jugador.inicioZ };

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
      iniciarNivel('deporte', true);
    } else {
      iniciarNivel(nivelActualId, false);
    }
  },
  () => {
    iniciarNivel(nivelActualId === 'deporte' ? 'colegio' : 'excursion', true);
  }
);
const controles = crearControles(
  () => {
    if (estadoPartida === 'jugando' && nivelActualId === 'excursion') {
      jugador.saltar();
    }
  },
  () => {
    if (estadoPartida === 'jugando' && nivelActualId === 'deporte') {
      const res = escena.chutarBalonCercano(jugador.estado.posicion, jugador.modelo.raiz.rotation.y);
      if (res.chutado) {
        interfaz.mostrarAvisoBalon(false);
        jugador.chutar(res.dirX, res.dirZ);
        Sonido.chutar();
      }
    }
  }
);

function mostrarAvisoAutobus(nivelConfig) {
  if (!avisoAutobus) return;
  avisoAutobus.textContent = `${nivelConfig.nombre} · Llegada en autobús`;
  avisoAutobus.classList.remove('oculto');
}

function ocultarAvisoAutobus() {
  avisoAutobus?.classList.add('oculto');
}

function iniciarNivel(nivelId, conAutobus = false) {
  nivelActualId = CONFIG.niveles[nivelId] ? nivelId : 'deporte';
  const nivelConfig = CONFIG.niveles[nivelActualId];

  autobus.cancelar();
  ocultarAvisoAutobus();
  ultimoPuntoSeguro.x = CONFIG.jugador.inicioX;
  ultimoPuntoSeguro.z = CONFIG.jugador.inicioZ;
  escena.establecerEscenario(nivelConfig.escenario);
  interfaz.configurarNivel(nivelConfig);
  if (nivelActualId === 'deporte') {
    golMarcadoNivel1 = false;
    vidaEntradaNivel2 = null;
    escena.reiniciarPelotasDeporte();
  }
  const vidaInicialNivel =
    nivelActualId === 'colegio' && vidaEntradaNivel2 !== null
      ? vidaEntradaNivel2
      : CONFIG.jugador.vidaInicial;
  jugador.reiniciar(vidaInicialNivel);
  sistemaAlimentos.reiniciar(nivelActualId);
  controles.limpiar();
  escena.actualizarPuerta(false, 10);
  interfaz.ocultarFinal();
  interfaz.mostrarAvisoBalon(false);
  interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
  interfaz.actualizarObjetivos(sistemaAlimentos.recolectados, false);

  // Recoloca la cámara de forma inmediata en el reinicio o cambio de nivel
  camera.position.set(
    CONFIG.jugador.inicioX + CONFIG.camara.offsetX,
    CONFIG.camara.offsetY,
    CONFIG.jugador.inicioZ + CONFIG.camara.offsetZ
  );
  camera.lookAt(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);

  if (conAutobus) {
    estadoPartida = 'bus';
    hudElemento?.classList.add('oculto');
    mostrarAvisoAutobus(nivelConfig);
    autobus.iniciarLlegada(nivelActualId, jugador, () => {
      ocultarAvisoAutobus();
      hudElemento?.classList.remove('oculto');
      jugador.modelo.raiz.visible = true;
      estadoPartida = 'jugando';
      musicaFondo.reproducirNivel(nivelActualId);
      controles.limpiar();
    });
  } else {
    estadoPartida = 'jugando';
    hudElemento?.classList.remove('oculto');
    jugador.modelo.raiz.visible = true;
    musicaFondo.reproducirNivel(nivelActualId);
  }
}

function iniciarConIntroduccion() {
  if (introMostrada) {
    iniciarNivel('deporte', true);
    return;
  }

  nivelActualId = 'deporte';
  estadoPartida = 'intro';
  escena.establecerEscenario(CONFIG.niveles.deporte.escenario);
  interfaz.configurarNivel(CONFIG.niveles.deporte);
  jugador.reiniciar();
  sistemaAlimentos.reiniciar('deporte');
  controles.limpiar();
  escena.actualizarPuerta(false, 10);
  interfaz.ocultarFinal();
  interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
  interfaz.actualizarObjetivos(sistemaAlimentos.recolectados, false);
  hudElemento?.classList.add('oculto');
  ocultarAvisoAutobus();

  camera.position.set(
    CONFIG.jugador.inicioX + CONFIG.camara.offsetX,
    CONFIG.camara.offsetY,
    CONFIG.jugador.inicioZ + CONFIG.camara.offsetZ
  );
  camera.lookAt(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);

  intro.mostrar(() => {
    introMostrada = true;
    iniciarNivel('deporte', true);
  });
}

iniciarConIntroduccion();

window.addEventListener('resize', () => {
  escena.actualizarTamano();
  if (estadoPartida === 'intro') {
    intro.posicionarBurbuja();
  }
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
    if (nivelActualId === 'deporte') {
      vidaEntradaNivel2 = Math.min(jugador.estado.vidaMaxima, jugador.estado.vida);
    }
    controles.limpiar();
    interfaz.mostrarAvisoBalon(false);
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
    interfaz.mostrarAvisoBalon(false);
    musicaFondo.pausar();
    Sonido.derrota();
    interfaz.mostrarDerrota(CONFIG.niveles[nivelActualId]);
  }
}

function pasoJuego(dt) {
  interfaz.actualizar(dt);
  if (estadoPartida !== 'intro' && estadoPartida !== 'bus') {
    escena.actualizarCicloDiaNoche(dt);
  }

  const puertaDesbloqueada = sistemaAlimentos.tieneTodosLosObjetivos();
  escena.actualizarPuerta(puertaDesbloqueada, dt);

  if (estadoPartida === 'intro') {
    intro.actualizar(dt);
    // Mantiene el encuadre centrado en Foody y Nutribuddy durante la conversación
    const focoX = 0.2;
    const focoZ = 5.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, focoX + CONFIG.camara.offsetX, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, CONFIG.camara.offsetY, 6, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, focoZ + CONFIG.camara.offsetZ, 6, dt);
    _objetivoCamara.set(
      camera.position.x - CONFIG.camara.offsetX,
      0,
      camera.position.z - CONFIG.camara.offsetZ
    );
    camera.lookAt(_objetivoCamara);
    return;
  }

  if (estadoPartida === 'bus') {
    if (nivelActualId === 'excursion') {
      escena.actualizarExcursion(dt);
    }
    autobus.actualizar(dt);
    // Encuadre estable de la parada y llegada del autobús al inicio del nivel
    const focoX = -0.3;
    const focoZ = 5.4;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, focoX + CONFIG.camara.offsetX, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, CONFIG.camara.offsetY, 6, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, focoZ + CONFIG.camara.offsetZ, 6, dt);
    _objetivoCamara.set(
      camera.position.x - CONFIG.camara.offsetX,
      0,
      camera.position.z - CONFIG.camara.offsetZ
    );
    camera.lookAt(_objetivoCamara);
    return;
  }

  if (estadoPartida === 'jugando') {
    const esDeporte = nivelActualId === 'deporte';
    const esExcursion = nivelActualId === 'excursion';
    if (esExcursion) {
      escena.actualizarExcursion(dt);
    }
    jugador.actualizar(
      dt,
      controles.estado,
      escena.resolverColisionesEstaticas,
      esExcursion ? escena.obtenerAlturaSuelo : null
    );

    if (esDeporte) {
      const mostrarAvisoBalon = escena.actualizarBalonesDeporte(dt, jugador.estado.posicion, () => {
        if (!golMarcadoNivel1) {
          golMarcadoNivel1 = true;
          jugador.curar(CONFIG.niveles.deporte.futbol.bonusGol);
          Sonido.aplausos();
          interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);
          interfaz.mostrarAviso('¡GOOOL! ¡Has conseguido 10 puntos extra de energía!', 'cura', 3.4);
        } else {
          interfaz.mostrarAviso('¡Gol! Ya conseguiste el bonus de energía en este nivel.', 'normal', 2.0);
        }
      });
      interfaz.mostrarAvisoBalon(mostrarAvisoBalon);
    } else {
      interfaz.mostrarAvisoBalon(false);
    }

    if (esExcursion) {
      const posJug = jugador.estado.posicion;
      // Guarda el último punto seguro en tierra firme (orilla sur o norte)
      if (jugador.estado.enSuelo && posJug.y <= 0.08 && Math.abs(posJug.z) >= 3.9) {
        ultimoPuntoSeguro.x = THREE.MathUtils.clamp(posJug.x, -15.5, 15.5);
        ultimoPuntoSeguro.z = posJug.z > 0 ? Math.max(4.4, posJug.z) : Math.min(-4.4, posJug.z);
      }

      // Si Foody cae al lago, pierde 20 puntos de energía y reaparece en un punto seguro
      if (escena.estaEnLago(posJug.x, posJug.z, posJug.y)) {
        const perdido = jugador.recibirDano(CONFIG.niveles.excursion.danoLago);
        Sonido.dano();
        interfaz.mostrarAviso(`¡Caíste al lago! -${perdido} vida`, 'dano');
        interfaz.actualizarVida(jugador.estado.vida, jugador.estado.vidaMaxima);

        posJug.set(ultimoPuntoSeguro.x, 0, ultimoPuntoSeguro.z);
        jugador.estado.velocidadY = 0;
        jugador.estado.enSuelo = true;
        jugador.estado.tiempoInvulnerableAlimento = 0.85;
        jugador.modelo.sombra.position.y = 0.02;
        jugador.modelo.sombra.scale.setScalar(1);
        comprobarDerrota();
      }
    }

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
