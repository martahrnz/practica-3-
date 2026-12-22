const SVG_FOODY = `
<svg viewBox="0 0 180 180" class="intro-personaje-svg" role="img" aria-label="Foody vestido de deporte">
  <defs>
    <radialGradient id="foody-piel" cx="45%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#fde0cc" />
      <stop offset="100%" stop-color="#f2b997" />
    </radialGradient>
    <linearGradient id="foody-pelo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f3c96e" />
      <stop offset="100%" stop-color="#cf9237" />
    </linearGradient>
    <linearGradient id="foody-camiseta" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>
  </defs>
  <!-- Sombra suelo -->
  <ellipse cx="90" cy="166" rx="44" ry="8" fill="rgba(15, 23, 42, 0.22)" />
  <!-- Piernas -->
  <rect x="64" y="132" width="20" height="20" rx="8" fill="#1e293b" />
  <rect x="96" y="132" width="20" height="20" rx="8" fill="#1e293b" />
  <!-- Zapatillas -->
  <rect x="57" y="149" width="29" height="14" rx="7" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
  <rect x="94" y="149" width="29" height="14" rx="7" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
  <path d="M58 158h27M95 158h27" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <!-- Brazos -->
  <g transform="rotate(-18 52 110)">
    <rect x="40" y="102" width="18" height="28" rx="9" fill="url(#foody-camiseta)" />
    <circle cx="49" cy="133" r="9" fill="url(#foody-piel)" />
  </g>
  <g transform="rotate(18 128 110)">
    <rect x="122" y="102" width="18" height="28" rx="9" fill="url(#foody-camiseta)" />
    <circle cx="131" cy="133" r="9" fill="url(#foody-piel)" />
  </g>
  <!-- Camiseta deportiva -->
  <path d="M58 100 Q90 92 122 100 L127 136 Q90 144 53 136 Z" fill="url(#foody-camiseta)" />
  <path d="M56 116 Q90 120 124 116 L125 125 Q90 129 55 125 Z" fill="#f8fafc" />
  <path d="M55 125 Q90 129 125 125 L125.5 129 Q90 133 54.5 129 Z" fill="#ef4444" />
  <circle cx="107" cy="109" r="5" fill="#facc15" stroke="#ffffff" stroke-width="1.5" />
  <!-- Cuello camiseta -->
  <ellipse cx="90" cy="99" rx="18" ry="6" fill="#f8fafc" />
  <!-- Orejas -->
  <circle cx="44" cy="66" r="10" fill="url(#foody-piel)" />
  <circle cx="136" cy="66" r="10" fill="url(#foody-piel)" />
  <!-- Cabeza grande -->
  <ellipse cx="90" cy="62" rx="46" ry="43" fill="url(#foody-piel)" />
  <!-- Pelo rubio + mechón rizado característico -->
  <path d="M46 58 Q48 16 90 16 Q132 16 134 58 Q128 34 106 32 Q88 30 74 36 Q56 42 46 58 Z" fill="url(#foody-pelo)" />
  <path d="M76 23 Q92 26 98 37 Q103 44 109 42 Q100 49 91 41 Q84 35 76 23 Z" fill="url(#foody-pelo)" />
  <!-- Mejillas -->
  <ellipse cx="64" cy="76" rx="10" ry="6" fill="#f19c8e" opacity="0.55" />
  <ellipse cx="116" cy="76" rx="10" ry="6" fill="#f19c8e" opacity="0.55" />
  <!-- Ojos verdes expresivos -->
  <ellipse cx="73" cy="63" rx="11" ry="9" fill="#ffffff" />
  <ellipse cx="107" cy="63" rx="11" ry="9" fill="#ffffff" />
  <circle cx="75" cy="64" r="6" fill="#1e8a35" />
  <circle cx="105" cy="64" r="6" fill="#1e8a35" />
  <circle cx="75" cy="64" r="3.4" fill="#0f172a" />
  <circle cx="105" cy="64" r="3.4" fill="#0f172a" />
  <circle cx="73" cy="61.5" r="1.8" fill="#ffffff" />
  <circle cx="103" cy="61.5" r="1.8" fill="#ffffff" />
  <!-- Párpados y cejas -->
  <path d="M62 59 Q73 54 84 59" fill="none" stroke="#8d5524" stroke-width="2.6" stroke-linecap="round" />
  <path d="M96 59 Q107 54 118 59" fill="none" stroke="#8d5524" stroke-width="2.6" stroke-linecap="round" />
  <path d="M61 48 Q72 42 84 48" fill="none" stroke="#8d5524" stroke-width="3.2" stroke-linecap="round" />
  <path d="M96 50 Q107 47 119 44" fill="none" stroke="#8d5524" stroke-width="3.2" stroke-linecap="round" />
  <!-- Nariz y sonrisa -->
  <ellipse cx="90" cy="73" rx="5.5" ry="4" fill="#eb9b85" />
  <path d="M81 82 Q91 90 100 81" fill="none" stroke="#b96458" stroke-width="3" stroke-linecap="round" />
</svg>
`;

const SVG_NUTRIBUDDY = `
<svg viewBox="0 0 210 220" class="nutribuddy-svg" role="img" aria-label="Nutribuddy, tu guía de nutrición">
  <defs>
    <radialGradient id="nb-cuerpo" cx="38%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#86efac" />
      <stop offset="55%" stop-color="#22c55e" />
      <stop offset="100%" stop-color="#15803d" />
    </radialGradient>
    <linearGradient id="nb-hoja" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#bef264" />
      <stop offset="100%" stop-color="#16a34a" />
    </linearGradient>
    <linearGradient id="nb-cinta" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f97316" />
      <stop offset="50%" stop-color="#facc15" />
      <stop offset="100%" stop-color="#f97316" />
    </linearGradient>
  </defs>
  <!-- Sombra -->
  <ellipse cx="102" cy="204" rx="50" ry="10" fill="rgba(15, 23, 42, 0.28)" />
  <!-- Piernas y zapatillas deportivas -->
  <rect x="74" y="168" width="16" height="24" rx="8" fill="#166534" />
  <rect x="114" y="168" width="16" height="24" rx="8" fill="#166534" />
  <rect x="64" y="185" width="32" height="16" rx="8" fill="#f8fafc" stroke="#14532d" stroke-width="2.5" />
  <rect x="108" y="185" width="32" height="16" rx="8" fill="#f8fafc" stroke="#14532d" stroke-width="2.5" />
  <path d="M66 194h28M110 194h28" stroke="#f97316" stroke-width="3" stroke-linecap="round" />

  <!-- Brazo izquierdo apoyado -->
  <g transform="rotate(14 48 128)">
    <rect x="30" y="118" width="18" height="44" rx="9" fill="#16a34a" />
    <circle cx="39" cy="162" r="11" fill="#fef3c7" stroke="#15803d" stroke-width="2" />
  </g>
  <!-- Brazo derecho saludando -->
  <g class="nb-brazo-saludo">
    <rect x="150" y="88" width="18" height="46" rx="9" transform="rotate(-38 159 124)" fill="#16a34a" />
    <circle cx="174" cy="92" r="12" fill="#fef3c7" stroke="#15803d" stroke-width="2" />
    <path d="M170 84v-7M177 83v-8M183 87l5-5" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" />
  </g>

  <!-- Tallo y hoja -->
  <path d="M102 52 Q100 32 108 20" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round" />
  <path d="M105 34 Q130 14 148 32 Q130 48 105 34 Z" fill="url(#nb-hoja)" stroke="#14532d" stroke-width="2" />
  <path d="M108 33 Q125 29 140 32" fill="none" stroke="#166534" stroke-width="2" stroke-linecap="round" />

  <!-- Cuerpo manzana amigable -->
  <path
    d="M102 58
       C132 44, 168 68, 164 114
       C161 154, 136 180, 112 178
       C106 177, 102 174, 102 174
       C102 174, 98 177, 92 178
       C68 180, 43 154, 40 114
       C36 68, 72 44, 102 58 Z"
    fill="url(#nb-cuerpo)"
    stroke="#14532d"
    stroke-width="3"
  />
  <!-- Brillo superior -->
  <ellipse cx="70" cy="84" rx="12" ry="7" transform="rotate(-32 70 84)" fill="#dcfce7" opacity="0.65" />

  <!-- Cinta deportiva en la frente -->
  <path d="M46 76 Q102 64 158 76 L156 89 Q102 77 48 89 Z" fill="url(#nb-cinta)" stroke="#9a3412" stroke-width="2" />
  <path d="M48 82 Q102 70 156 82" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.85" />

  <!-- Ojos grandes y expresivos -->
  <ellipse cx="82" cy="112" rx="13" ry="15" fill="#ffffff" stroke="#14532d" stroke-width="2" />
  <ellipse cx="122" cy="112" rx="13" ry="15" fill="#ffffff" stroke="#14532d" stroke-width="2" />
  <circle cx="84" cy="113" r="7.5" fill="#0f172a" />
  <circle cx="120" cy="113" r="7.5" fill="#0f172a" />
  <circle cx="81" cy="108" r="3" fill="#ffffff" />
  <circle cx="117" cy="108" r="3" fill="#ffffff" />

  <!-- Mejillas -->
  <ellipse cx="64" cy="130" rx="10" ry="6" fill="#fb7185" opacity="0.55" />
  <ellipse cx="140" cy="130" rx="10" ry="6" fill="#fb7185" opacity="0.55" />

  <!-- Sonrisa alegre -->
  <path d="M84 134 Q102 154 120 134 Z" fill="#fef3c7" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" />
  <path d="M90 142 Q102 150 114 142" fill="#f87171" />

  <!-- Silbato / insignia deportiva -->
  <path d="M86 154 Q102 164 118 154" fill="none" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round" opacity="0.9" />
  <circle cx="102" cy="160" r="6" fill="#facc15" stroke="#92400e" stroke-width="1.8" />
</svg>
`;

const PASOS_INTRO = [
  {
    modo: 'historia',
    etiqueta: 'Historia de Foody',
    titulo: 'Una aventura con poca energía',
    texto:
      'Foody es un niño que siempre ha comido sin pensar en los alimentos ni en las cantidades. Como consecuencia, ha perdido gran parte de su energía y ahora necesita recuperarla para continuar con sus aventuras.',
    mostrarEnergia: true,
    notaEnergia: 'Foody perdió parte de su fuerza y debe comer mejor para recuperarse.',
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'historia',
    etiqueta: 'Punto de partida',
    titulo: 'Comienzas con 50 de 100',
    texto:
      'Al iniciar la partida, Foody empieza con 50 puntos de energía sobre un máximo de 100. Si toma buenas decisiones, llenará su barra y podrá superar cada reto.',
    mostrarEnergia: true,
    notaEnergia: 'Energía inicial: 50 / 100 puntos.',
    botonSiguiente: 'Conocer a Nutribuddy',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · Hola',
    titulo: '¡Solo puedes esquivarlos!',
    texto:
      '¡Hola! Soy Nutribuddy y seré tu guía. Recuerda la primera norma: Foody no puede atacar ni dañar a los enemigos que caen del cielo. ¡Únicamente puede esquivarlos!',
    extraHtml: '<div class="intro-regla-nota">Muévete rápido para evitar chocolates, yogures y hamburguesas.</div>',
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · Energía',
    titulo: 'Cada buen alimento suma +10',
    texto:
      'Cuando Foody come un alimento o bebida en su cantidad adecuada, recupera energía para seguir adelante.',
    extraHtml:
      '<div class="intro-regla-destacado"><span class="destacado-num">+10</span><span>puntos de energía por cada alimento necesario.</span></div>',
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · Cantidades',
    titulo: '¡Cuidado con comer de más!',
    texto:
      'El consumo excesivo de alimentos puntuales o recurrentes resta energía cada vez más rápido:',
    extraHtml: `
      <div class="intro-secuencia">
        <div class="secuencia-paso"><strong>1.ª vez</strong><span>-10</span></div>
        <div class="secuencia-sep" aria-hidden="true">→</div>
        <div class="secuencia-paso"><strong>2.ª vez</strong><span>-20</span></div>
        <div class="secuencia-sep" aria-hidden="true">→</div>
        <div class="secuencia-paso"><strong>3.ª vez</strong><span>-30</span></div>
        <div class="secuencia-sep" aria-hidden="true">→</div>
        <div class="secuencia-paso"><strong>y más…</strong><span>-40</span></div>
      </div>
    `,
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · Refrescos',
    titulo: 'Solo 1 refresco por nivel',
    texto:
      'Los refrescos solo se pueden consumir una vez por nivel. Si Foody tiene menos de 30 puntos de energía, ¡el refresco le recupera 50 puntos!',
    extraHtml:
      '<div class="intro-regla-nota">Con 30 o más puntos suma +10 si aún te falta en la barra. ¡Un segundo refresco resta energía!</div>',
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · La puerta',
    titulo: 'Reúne todas las provisiones',
    texto:
      'Para poder abrir y atravesar la puerta del nivel, Foody tiene que recoger todos los alimentos y bebidas necesarios. Si le falta alguno, ¡no podrá pasar al siguiente nivel!',
    extraHtml:
      '<div class="intro-regla-nota">Observa el panel de Provisiones arriba a la derecha para ver qué te falta.</div>',
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · Controles',
    titulo: 'Cómo moverte y saltar',
    texto: 'Estos son los controles para guiar a Foody durante la aventura:',
    extraHtml: `
      <div class="intro-controles">
        <div class="intro-control-fila">
          <span class="intro-control-label">Moverse</span>
          <div class="intro-teclas">
            <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
            <span class="intro-o">o</span>
            <kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd>
          </div>
        </div>
        <div class="intro-control-fila">
          <span class="intro-control-label">Saltar</span>
          <div class="intro-teclas">
            <kbd class="tecla-larga">Espacio</kbd>
          </div>
        </div>
      </div>
    `,
    botonSiguiente: 'Siguiente',
  },
  {
    modo: 'guia',
    etiqueta: 'Nutribuddy · ¡Ánimo!',
    titulo: '¡A por tu gran aventura!',
    texto:
      '¡Muy bien, Foody! Ya conoces todas las normas y los controles. Esquiva los peligros, cuida tus comidas y recupera toda tu energía. ¡Confío en ti, adelante!',
    extraHtml:
      '<div class="intro-regla-destacado exito"><span class="destacado-num">50 / 100</span><span>¡Todo listo para empezar el Día del Deporte!</span></div>',
    botonSiguiente: '¡Comenzar aventura!',
  },
];

export function crearIntro() {
  const capaIntro = document.getElementById('capa-intro');
  let indicePaso = 0;
  let activo = false;
  let callbackFin = null;

  function manejarTecla(e) {
    if (!activo) return;
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) {
        avanzar();
      }
    } else if (e.code === 'ArrowLeft' && indicePaso > 0) {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) {
        retroceder();
      }
    }
  }

  function renderizar() {
    const paso = PASOS_INTRO[indicePaso];
    const total = PASOS_INTRO.length;
    const numeroPaso = indicePaso + 1;
    const esPrimero = indicePaso === 0;
    const esUltimo = indicePaso === total - 1;

    if (paso.modo === 'historia') {
      capaIntro.innerHTML = `
        <div class="intro-historia-tarjeta" role="dialog" aria-modal="true" aria-labelledby="intro-titulo">
          <div class="intro-historia-visual">
            ${SVG_FOODY}
          </div>
          <div class="intro-historia-contenido">
            <div class="intro-kicker">
              <span>${paso.etiqueta}</span>
              <span aria-hidden="true">·</span>
              <span class="intro-paso-num">${numeroPaso} / ${total}</span>
            </div>
            <h2 id="intro-titulo" class="intro-titulo">${paso.titulo}</h2>
            <p class="intro-texto">${paso.texto}</p>
            ${
              paso.mostrarEnergia
                ? `
              <div class="intro-energia-caja" aria-label="Energía inicial de Foody: 50 de 100">
                <div class="intro-energia-cabecera">
                  <span>Energía de Foody</span>
                  <span class="intro-energia-valor">50 / 100</span>
                </div>
                <div class="intro-energia-pista">
                  <div class="intro-energia-relleno"></div>
                </div>
                <p class="intro-energia-nota">${paso.notaEnergia}</p>
              </div>
            `
                : ''
            }
            <div class="intro-acciones">
              ${
                !esPrimero
                  ? '<button type="button" id="intro-btn-anterior" class="intro-btn-secundario">Anterior</button>'
                  : '<span></span>'
              }
              <button type="button" id="intro-btn-siguiente" class="intro-btn-primario">${paso.botonSiguiente}</button>
            </div>
          </div>
        </div>
      `;
    } else {
      capaIntro.innerHTML = `
        <div class="intro-guia-escena" role="dialog" aria-modal="true" aria-labelledby="intro-titulo">
          <div class="intro-guia-mascota">
            ${SVG_NUTRIBUDDY}
          </div>
          <div class="intro-bocadillo">
            <div class="intro-kicker bocadillo-kicker">
              <span>${paso.etiqueta}</span>
              <span aria-hidden="true">·</span>
              <span class="intro-paso-num">${numeroPaso} / ${total}</span>
            </div>
            <h2 id="intro-titulo" class="intro-titulo bocadillo-titulo">${paso.titulo}</h2>
            <p class="intro-texto bocadillo-texto">${paso.texto}</p>
            ${paso.extraHtml || ''}
            <div class="intro-acciones">
              <button type="button" id="intro-btn-anterior" class="intro-btn-secundario bocadillo-anterior">Anterior</button>
              <button type="button" id="intro-btn-siguiente" class="intro-btn-primario${esUltimo ? ' boton-empezar' : ''}">${paso.botonSiguiente}</button>
            </div>
          </div>
        </div>
      `;
    }

    const btnAnterior = document.getElementById('intro-btn-anterior');
    const btnSiguiente = document.getElementById('intro-btn-siguiente');
    btnAnterior?.addEventListener('click', retroceder);
    btnSiguiente?.addEventListener('click', avanzar);
    btnSiguiente?.focus({ preventScroll: true });
  }

  function avanzar() {
    if (!activo) return;
    if (indicePaso < PASOS_INTRO.length - 1) {
      indicePaso += 1;
      renderizar();
    } else {
      cerrar();
    }
  }

  function retroceder() {
    if (!activo || indicePaso <= 0) return;
    indicePaso -= 1;
    renderizar();
  }

  function cerrar() {
    if (!activo) return;
    activo = false;
    capaIntro.classList.add('oculto');
    capaIntro.innerHTML = '';
    window.removeEventListener('keydown', manejarTecla, true);
    const cb = callbackFin;
    callbackFin = null;
    cb?.();
  }

  function mostrar(alTerminar) {
    if (!capaIntro) {
      alTerminar?.();
      return;
    }
    indicePaso = 0;
    activo = true;
    callbackFin = alTerminar;
    capaIntro.classList.remove('oculto');
    window.addEventListener('keydown', manejarTecla, true);
    renderizar();
  }

  return {
    mostrar,
    estaActiva: () => activo,
  };
}
