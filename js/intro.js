import * as THREE from 'three';

const GUION_INTRO = [
  {
    hablante: 'foody',
    etiqueta: 'Foody',
    texto:
      '¡Hola! Soy Foody. Siempre he comido sin pensar en qué alimentos elegía ni en qué cantidades…',
    accion: 'triste',
  },
  {
    hablante: 'foody',
    etiqueta: 'Foody',
    texto:
      'Por eso he perdido gran parte de mi energía. ¡Ahora mismo solo tengo 50 puntos sobre 100!',
    extraHtml: `
      <div class="bocadillo-energia" aria-label="Energía de Foody: 50 de 100">
        <div class="bocadillo-energia-cabecera">
          <span>Energía</span>
          <strong>50 / 100</strong>
        </div>
        <div class="bocadillo-energia-pista"><div class="bocadillo-energia-relleno"></div></div>
      </div>
    `,
    accion: 'triste',
  },
  {
    hablante: 'foody',
    etiqueta: 'Foody',
    texto: '¡Necesito recuperar mi energía para poder continuar con mis aventuras!',
    accion: 'salto',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto:
      '¡Hola, Foody! Soy Nutribuddy y te voy a ayudar. Primero: no puedes atacar ni dañar a los enemigos. ¡Solo puedes esquivarlos!',
    accion: 'saludo',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto: 'Cada alimento o bebida que tomes en su cantidad adecuada suma +10 puntos de energía.',
    extraHtml: '<div class="bocadillo-destacado verde">+10 energía por alimento necesario</div>',
    accion: 'hablar',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto:
      '¡Ojo con el consumo excesivo! Comer de más resta energía cada vez más rápido:',
    extraHtml: `
      <div class="bocadillo-secuencia">
        <span><strong>1.ª</strong> -10</span>
        <span aria-hidden="true">→</span>
        <span><strong>2.ª</strong> -20</span>
        <span aria-hidden="true">→</span>
        <span><strong>3.ª</strong> -30</span>
        <span aria-hidden="true">→</span>
        <span><strong>+</strong> -40…</span>
      </div>
    `,
    accion: 'hablar',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto:
      'Los refrescos solo se pueden tomar 1 vez por nivel: si tienes menos de 30 de energía recuperan +50 puntos (con 30 o más, solo +10). ¡Si tomas otro, restará energía!',
    accion: 'hablar',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto:
      'Para poder atravesar la puerta y pasar al siguiente nivel, debes recoger todos los alimentos y bebidas necesarios. ¡Sin ellos no podrás cruzar!',
    accion: 'hablar',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto: 'Es muy fácil controlarte en tu aventura:',
    extraHtml: `
      <div class="bocadillo-controles">
        <div class="bocadillo-control-fila">
          <span>Moverse</span>
          <div class="bocadillo-teclas">
            <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
            <span class="bocadillo-o">o</span>
            <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd>
          </div>
        </div>
        <div class="bocadillo-control-fila">
          <span>Saltar</span>
          <div class="bocadillo-teclas"><kbd class="tecla-larga">Espacio</kbd></div>
        </div>
      </div>
    `,
    accion: 'hablar',
  },
  {
    hablante: 'nutribuddy',
    etiqueta: 'Nutribuddy',
    texto: '¡Ya estás listo, Foody! ¡Mucho ánimo y a por tu gran aventura!',
    accion: 'saludo',
  },
  {
    hablante: 'foody',
    etiqueta: 'Foody',
    texto: '¡Gracias, Nutribuddy! ¡Voy a darlo todo! ¡Allá llega mi autobús!',
    accion: 'salto',
    botonTexto: 'Subir al autobús',
  },
];

const _proy = new THREE.Vector3();

export function crearIntro(camera, jugador, nutribuddy) {
  const capaIntro = document.getElementById('capa-intro');
  let indicePaso = 0;
  let fase = 'inactivo'; // 'inactivo' | 'dialogo' | 'salida_nutri'
  let tiempo = 0;
  let tiempoPaso = 0;
  let callbackFin = null;
  let burbujaEl = null;

  // Posiciones físicas dentro del escenario para que ambos se vean claros y sin solaparse
  const foodyPosBase = new THREE.Vector3(-0.85, 0, 6.25);
  const nutriPosBase = new THREE.Vector3(1.25, 0, 4.15);
  const nutriPosEntrada = new THREE.Vector3(6.8, 0, -1.4);

  function manejarTecla(e) {
    if (fase !== 'dialogo') return;
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) avanzar();
    } else if (e.code === 'ArrowLeft' && indicePaso > 0) {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) retroceder();
    }
  }

  function renderizarBurbuja() {
    const paso = GUION_INTRO[indicePaso];
    const esFoody = paso.hablante === 'foody';
    const numero = indicePaso + 1;
    const total = GUION_INTRO.length;
    const esPrimero = indicePaso === 0;
    const esUltimo = indicePaso === total - 1;

    capaIntro.innerHTML = `
      <div
        id="bocadillo-escena"
        class="bocadillo-escena ${esFoody ? 'habla-foody' : 'habla-nutribuddy'}"
        role="dialog"
        aria-live="polite"
      >
        <div class="bocadillo-cabecera">
          <span class="bocadillo-nombre">${paso.etiqueta}</span>
          <span class="bocadillo-paso">${numero} / ${total}</span>
        </div>
        <p class="bocadillo-mensaje">${paso.texto}</p>
        ${paso.extraHtml || ''}
        <div class="bocadillo-acciones">
          ${
            !esPrimero
              ? '<button type="button" id="intro-btn-anterior" class="bocadillo-btn-sec">Anterior</button>'
              : '<span></span>'
          }
          <button type="button" id="intro-btn-siguiente" class="bocadillo-btn-pri${esUltimo ? ' final' : ''}">
            ${paso.botonTexto || 'Siguiente'}
          </button>
        </div>
        <div id="bocadillo-cola" class="bocadillo-cola" aria-hidden="true"></div>
      </div>
    `;

    burbujaEl = document.getElementById('bocadillo-escena');
    document.getElementById('intro-btn-anterior')?.addEventListener('click', retroceder);
    const btnSig = document.getElementById('intro-btn-siguiente');
    btnSig?.addEventListener('click', avanzar);
    btnSig?.focus({ preventScroll: true });
    posicionarBurbuja();
  }

  function posicionarBurbuja() {
    if (!burbujaEl || fase !== 'dialogo') return;
    const paso = GUION_INTRO[indicePaso];
    const objetivo = paso.hablante === 'foody' ? jugador.modelo.raiz.position : nutribuddy.modelo.raiz.position;
    const alturaCabeza = paso.hablante === 'foody' ? 2.15 : 2.02;

    _proy.set(objetivo.x, objetivo.y + alturaCabeza, objetivo.z).project(camera);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sx = (_proy.x * 0.5 + 0.5) * vw;
    const sy = (-_proy.y * 0.5 + 0.5) * vh;

    const ancho = burbujaEl.offsetWidth || 340;
    const alto = burbujaEl.offsetHeight || 160;
    const margen = 16;

    // Coloca el bocadillo ligeramente desplazado hacia el centro y justo sobre la cabeza
    let left = sx - ancho * (paso.hablante === 'foody' ? 0.42 : 0.58);
    left = THREE.MathUtils.clamp(left, margen, Math.max(margen, vw - ancho - margen));

    let top = sy - alto - 22;
    const debajo = top < margen;
    if (debajo) {
      top = Math.min(vh - alto - margen, sy + 28);
    }

    burbujaEl.style.left = `${Math.round(left)}px`;
    burbujaEl.style.top = `${Math.round(top)}px`;
    burbujaEl.classList.toggle('cola-arriba', debajo);

    const cola = document.getElementById('bocadillo-cola');
    if (cola) {
      const colaLeft = THREE.MathUtils.clamp(sx - left - 11, 24, Math.max(24, ancho - 46));
      cola.style.left = `${Math.round(colaLeft)}px`;
    }
  }

  function avanzar() {
    if (fase !== 'dialogo') return;
    if (indicePaso < GUION_INTRO.length - 1) {
      indicePaso += 1;
      tiempoPaso = 0;
      if (indicePaso === 3) {
        // Nutribuddy aparece físicamente en el escenario al terminar la historia de Foody
        nutribuddy.modelo.raiz.visible = true;
        nutribuddy.modelo.raiz.position.copy(nutriPosEntrada);
      }
      renderizarBurbuja();
    } else {
      // Salida rápida de Nutribuddy saludando antes de que entre el autobús
      fase = 'salida_nutri';
      tiempoPaso = 0;
      capaIntro.classList.add('oculto');
      capaIntro.innerHTML = '';
      burbujaEl = null;
      window.removeEventListener('keydown', manejarTecla, true);
    }
  }

  function retroceder() {
    if (fase !== 'dialogo' || indicePaso <= 0) return;
    indicePaso -= 1;
    tiempoPaso = 0;
    if (indicePaso < 3) {
      nutribuddy.modelo.raiz.visible = false;
    } else {
      nutribuddy.modelo.raiz.visible = true;
      nutribuddy.modelo.raiz.position.copy(nutriPosBase);
    }
    renderizarBurbuja();
  }

  function mostrar(alTerminar) {
    if (!capaIntro) {
      alTerminar?.();
      return;
    }
    indicePaso = 0;
    tiempo = 0;
    tiempoPaso = 0;
    fase = 'dialogo';
    callbackFin = alTerminar;

    // Coloca a Foody visible en escena desde el primer instante
    jugador.modelo.raiz.visible = true;
    jugador.estado.posicion.copy(foodyPosBase);
    jugador.modelo.raiz.rotation.y = Math.PI * 0.25;
    jugador.modelo.cuerpo.position.y = 0;
    jugador.modelo.piernaIzq.rotation.x = 0;
    jugador.modelo.piernaDer.rotation.x = 0;
    jugador.modelo.brazoIzq.rotation.x = 0;
    jugador.modelo.brazoDer.rotation.x = 0;

    nutribuddy.modelo.raiz.visible = false;
    nutribuddy.modelo.raiz.position.copy(nutriPosEntrada);

    capaIntro.classList.remove('oculto');
    window.addEventListener('keydown', manejarTecla, true);
    renderizarBurbuja();
  }

  function actualizar(dt) {
    if (fase === 'inactivo') return;
    tiempo += dt;
    tiempoPaso += dt;

    if (fase === 'salida_nutri') {
      const t = Math.min(1, tiempoPaso / 0.65);
      const ease = t * t;
      nutribuddy.modelo.raiz.position.lerpVectors(nutriPosBase, nutriPosEntrada, ease);
      nutribuddy.modelo.raiz.position.y = Math.abs(Math.sin(t * Math.PI * 3)) * 0.5;
      nutribuddy.modelo.raiz.rotation.y = Math.atan2(
        nutriPosEntrada.x - nutriPosBase.x,
        nutriPosEntrada.z - nutriPosBase.z
      );
      nutribuddy.actualizar(dt, { saludando: true, caminando: true });

      // Foody mira feliz hacia Nutribuddy despidiéndose
      jugador.modelo.brazoDer.rotation.x = -0.55 + Math.sin(tiempo * 14) * 0.35;
      jugador.modelo.cuerpo.position.y = Math.sin(tiempo * 4.5) * 0.03;

      if (t >= 1) {
        nutribuddy.modelo.raiz.visible = false;
        nutribuddy.modelo.raiz.position.y = 0;
        fase = 'inactivo';
        const cb = callbackFin;
        callbackFin = null;
        cb?.();
      }
      return;
    }

    const paso = GUION_INTRO[indicePaso];
    const foodyHabla = paso.hablante === 'foody';
    const nutriVisible = indicePaso >= 3;

    // --- Animación física de Foody ---
    jugador.estado.posicion.x = foodyPosBase.x;
    jugador.estado.posicion.z = foodyPosBase.z;

    const angObjetivoFoody = nutriVisible ? 1.32 : 0.72; // Mira a Nutribuddy al conversar, o a cámara al presentarse
    let diffF = angObjetivoFoody - jugador.modelo.raiz.rotation.y;
    while (diffF > Math.PI) diffF -= Math.PI * 2;
    while (diffF < -Math.PI) diffF += Math.PI * 2;
    jugador.modelo.raiz.rotation.y += diffF * (1 - Math.exp(-8 * dt));

    if (foodyHabla && paso.accion === 'salto' && tiempoPaso < 0.75) {
      const ts = tiempoPaso / 0.75;
      jugador.estado.posicion.y = Math.sin(ts * Math.PI) * 0.72;
      jugador.modelo.brazoIzq.rotation.x = -0.65;
      jugador.modelo.brazoDer.rotation.x = -0.65;
      jugador.modelo.sombra.position.y = 0.02 - jugador.estado.posicion.y;
      jugador.modelo.sombra.scale.setScalar(Math.max(0.65, 1 - jugador.estado.posicion.y * 0.25));
    } else if (foodyHabla && paso.accion === 'triste') {
      jugador.estado.posicion.y = 0;
      jugador.modelo.sombra.position.y = 0.02;
      jugador.modelo.sombra.scale.setScalar(1);
      jugador.modelo.cuerpo.position.y = Math.abs(Math.sin(tiempo * 4.8)) * 0.035;
      jugador.modelo.brazoIzq.rotation.x = -0.18 + Math.sin(tiempo * 3.8) * 0.1;
      jugador.modelo.brazoDer.rotation.x = -0.18 - Math.sin(tiempo * 3.8) * 0.1;
    } else if (foodyHabla) {
      jugador.estado.posicion.y = 0;
      jugador.modelo.sombra.position.y = 0.02;
      jugador.modelo.cuerpo.position.y = Math.abs(Math.sin(tiempo * 6.8)) * 0.045;
      jugador.modelo.brazoDer.rotation.x = -0.4 + Math.sin(tiempo * 7) * 0.22;
      jugador.modelo.brazoIzq.rotation.x = -0.25 - Math.cos(tiempo * 6) * 0.15;
    } else {
      // Foody escucha atentamente a Nutribuddy con un pequeño balanceo y asentimiento
      jugador.estado.posicion.y = 0;
      jugador.modelo.sombra.position.y = 0.02;
      jugador.modelo.sombra.scale.setScalar(1);
      jugador.modelo.cuerpo.position.y = Math.sin(tiempo * 3.4) * 0.025;
      jugador.modelo.brazoIzq.rotation.x = THREE.MathUtils.damp(jugador.modelo.brazoIzq.rotation.x, 0, 8, dt);
      jugador.modelo.brazoDer.rotation.x = THREE.MathUtils.damp(jugador.modelo.brazoDer.rotation.x, 0, 8, dt);
    }

    // --- Animación física y entrada saltarina de Nutribuddy ---
    if (nutriVisible) {
      const distNutri = nutribuddy.modelo.raiz.position.distanceTo(nutriPosBase);
      if (distNutri > 0.08 && indicePaso === 3 && tiempoPaso < 0.85) {
        const te = Math.min(1, tiempoPaso / 0.85);
        const ease = 1 - Math.pow(1 - te, 3);
        nutribuddy.modelo.raiz.position.lerpVectors(nutriPosEntrada, nutriPosBase, ease);
        nutribuddy.modelo.raiz.position.y = Math.abs(Math.sin(te * Math.PI * 3)) * 0.6;
        nutribuddy.modelo.raiz.rotation.y = Math.atan2(
          nutriPosBase.x - nutriPosEntrada.x,
          nutriPosBase.z - nutriPosEntrada.z
        );
        nutribuddy.actualizar(dt, { caminando: true, saludando: true });
      } else {
        nutribuddy.modelo.raiz.position.x = nutriPosBase.x;
        nutribuddy.modelo.raiz.position.z = nutriPosBase.z;
        nutribuddy.modelo.raiz.position.y = 0;
        const angNutri = -0.52; // Mira hacia Foody y hacia la cámara
        let diffN = angNutri - nutribuddy.modelo.raiz.rotation.y;
        while (diffN > Math.PI) diffN -= Math.PI * 2;
        while (diffN < -Math.PI) diffN += Math.PI * 2;
        nutribuddy.modelo.raiz.rotation.y += diffN * (1 - Math.exp(-9 * dt));
        nutribuddy.actualizar(dt, {
          hablando: !foodyHabla,
          saludando: !foodyHabla && paso.accion === 'saludo',
        });
      }
    }

    posicionarBurbuja();
  }

  return {
    mostrar,
    actualizar,
    posicionarBurbuja,
    estaActiva: () => fase !== 'inactivo',
  };
}
