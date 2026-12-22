import { CONFIG } from './config.js';

const ICONOS_ALIMENTOS = {
  agua: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="9" ry="2.2" fill="rgba(0,0,0,0.28)" />
      <rect x="13" y="15" width="14" height="20" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4" />
      <path d="M13 16 L16.2 10 H23.8 L27 16 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" stroke-linejoin="round" />
      <rect x="16.5" y="4.5" width="7" height="5.5" rx="1.6" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.2" />
      <rect x="13.5" y="21" width="13" height="7" fill="#f8fafc" />
      <path d="M15.5 18 V32" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.85" />
      <path d="M16 24.5 H24" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  `,
  pollo: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="34" rx="12" ry="2.5" fill="rgba(0,0,0,0.28)" />
      <g transform="rotate(-18 20 20)">
        <rect x="20" y="17.5" width="13" height="5" rx="2" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1" />
        <circle cx="33.5" cy="18.2" r="3" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1" />
        <circle cx="33.5" cy="21.8" r="3" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1" />
        <ellipse cx="14.5" cy="20" rx="10.5" ry="7.8" fill="#b45309" stroke="#78350f" stroke-width="1.3" />
        <ellipse cx="12.5" cy="17.2" rx="6.2" ry="3.1" fill="#d97706" opacity="0.85" />
        <circle cx="9.8" cy="15.8" r="1.6" fill="#fde68a" opacity="0.55" />
      </g>
    </svg>
  `,
  refresco: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="9.5" ry="2.2" fill="rgba(0,0,0,0.28)" />
      <rect x="12" y="8" width="16" height="26" rx="2.5" fill="#ef4444" stroke="#b91c1c" stroke-width="1.3" />
      <ellipse cx="20" cy="8.5" rx="8" ry="2.6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1" />
      <ellipse cx="20" cy="33.5" rx="8" ry="2.4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1" />
      <path d="M12.2 21.5 L27.8 16.5 V22.5 L12.2 27.5 Z" fill="#f8fafc" opacity="0.95" />
      <rect x="15" y="10" width="2.2" height="21" rx="1" fill="#fca5a5" opacity="0.5" />
      <ellipse cx="20" cy="8.3" rx="2.8" ry="1" fill="#94a3b8" />
    </svg>
  `,
  pan: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="34" rx="14" ry="2.5" fill="rgba(0,0,0,0.28)" />
      <g transform="rotate(-14 20 21)">
        <rect x="4" y="13" width="32" height="15" rx="7.5" fill="#d97706" stroke="#92400e" stroke-width="1.4" />
        <path d="M8 16.5 Q20 13.5 32 16.5" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" />
        <path d="M12.5 14 L15.5 22.5" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M19 13.8 L22 22.3" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M25.5 14.3 L28.2 22" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
      </g>
    </svg>
  `,
  yogur: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="9.5" ry="2.2" fill="rgba(0,0,0,0.28)" />
      <path d="M10.5 12 H29.5 L26.5 33.5 H13.5 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3" stroke-linejoin="round" />
      <path d="M11.6 19.5 H28.4 L27.3 27.5 H12.7 Z" fill="#f472b6" />
      <ellipse cx="20" cy="11.5" rx="11.2" ry="3.2" fill="#ec4899" stroke="#be185d" stroke-width="1.2" />
      <ellipse cx="20" cy="10.4" rx="7.5" ry="1.4" fill="#f9a8d4" opacity="0.65" />
    </svg>
  `,
  legumbre: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="35" rx="11" ry="2.3" fill="rgba(0,0,0,0.28)" />
      <path d="M7 18 H33 L29 33 H11 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="1.3" stroke-linejoin="round" />
      <ellipse cx="20" cy="18" rx="13.2" ry="5.4" fill="#78350f" stroke="#fef3c7" stroke-width="2" />
      <circle cx="15" cy="17.5" r="2.6" fill="#fbbf24" />
      <circle cx="21" cy="16" r="2.7" fill="#92400e" />
      <circle cx="25.5" cy="18.2" r="2.4" fill="#4ade80" />
      <circle cx="19" cy="19.5" r="2.5" fill="#fbbf24" />
      <circle cx="13" cy="19.2" r="2" fill="#4ade80" />
      <circle cx="23.5" cy="19.8" r="2.1" fill="#f59e0b" />
    </svg>
  `,
  zanahoria: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="9" ry="2" fill="rgba(0,0,0,0.28)" />
      <g transform="rotate(24 20 21)">
        <path d="M18 12 L13 4.5" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M20 12 V3.5" stroke="#22c55e" stroke-width="3.4" stroke-linecap="round" />
        <path d="M22 12 L27 4.5" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M13 13 C13 10.5 27 10.5 27 13 L20 35.5 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.3" stroke-linejoin="round" />
        <path d="M16 18 H21" stroke="#fdba74" stroke-width="1.6" stroke-linecap="round" />
        <path d="M18 24 H22.5" stroke="#fdba74" stroke-width="1.5" stroke-linecap="round" />
      </g>
    </svg>
  `,
  manzana: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="9.5" ry="2.2" fill="rgba(0,0,0,0.28)" />
      <path d="M20 12 C20 8.5 21.5 6.5 23 5.5" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round" />
      <ellipse cx="26.5" cy="8.5" rx="5.2" ry="2.5" transform="rotate(-24 26.5 8.5)" fill="#22c55e" stroke="#15803d" stroke-width="1" />
      <path
        d="M20 13.5 C14.5 10.5 8 14.5 8.5 22.5 C9 30.5 14.5 34.5 18 33.8 C19.2 33.5 20 32.8 20 32.8 C20 32.8 20.8 33.5 22 33.8 C25.5 34.5 31 30.5 31.5 22.5 C32 14.5 25.5 10.5 20 13.5 Z"
        fill="#dc2626"
        stroke="#991b1b"
        stroke-width="1.3"
      />
      <ellipse cx="14.2" cy="19.2" rx="2.6" ry="4.2" transform="rotate(20 14.2 19.2)" fill="#fca5a5" opacity="0.6" />
    </svg>
  `,
  galletas: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="36" rx="11.5" ry="2.3" fill="rgba(0,0,0,0.28)" />
      <ellipse cx="21" cy="28" rx="11.5" ry="4.6" fill="#c08036" stroke="#78350f" stroke-width="1.1" />
      <ellipse cx="17.5" cy="22" rx="11.2" ry="4.5" fill="#d99b4e" stroke="#78350f" stroke-width="1.1" />
      <ellipse cx="20" cy="15.5" rx="11.2" ry="5.2" fill="#e0a960" stroke="#92400e" stroke-width="1.2" />
      <circle cx="15" cy="14.5" r="1.7" fill="#451a03" />
      <circle cx="22.5" cy="13.5" r="1.6" fill="#451a03" />
      <circle cx="25.5" cy="17" r="1.5" fill="#451a03" />
      <circle cx="18.8" cy="17.5" r="1.6" fill="#451a03" />
      <circle cx="13" cy="22.5" r="1.4" fill="#451a03" />
      <circle cx="21.5" cy="23.5" r="1.4" fill="#451a03" />
    </svg>
  `,
  bocadillo: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="34" rx="13.5" ry="2.4" fill="rgba(0,0,0,0.28)" />
      <rect x="5" y="23.5" width="30" height="7" rx="3.5" fill="#d97706" stroke="#92400e" stroke-width="1.2" />
      <rect x="6" y="20.5" width="28" height="4" rx="1.6" fill="#f472b6" />
      <rect x="5.5" y="17.8" width="29" height="3.2" rx="1" fill="#facc15" />
      <path d="M5 17.5 Q9 14.5 13 17.5 T21 17.5 T29 17.5 T35 17.5" fill="none" stroke="#22c55e" stroke-width="3.2" stroke-linecap="round" />
      <path d="M5 16.5 C5 10 35 10 35 16.5 Z" fill="#d97706" stroke="#92400e" stroke-width="1.3" stroke-linejoin="round" />
      <path d="M12 12.2 Q20 10.6 28 12.2" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round" opacity="0.85" />
    </svg>
  `,
  platano: `
    <svg viewBox="0 0 40 40" class="icono-alimento-svg" aria-hidden="true">
      <ellipse cx="20" cy="35" rx="11" ry="2.2" fill="rgba(0,0,0,0.28)" />
      <path
        d="M9 11 C7.5 23 16 32.5 31.5 28.5 C23.5 27.5 15.5 21 14 11.5 Z"
        fill="#facc15"
        stroke="#ca8a04"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
      <path d="M11.5 15 C12.5 22.5 18 27 25.5 27.8" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" />
      <rect x="9.5" y="7" width="4" height="5" rx="1.2" transform="rotate(-12 11.5 9.5)" fill="#713f12" />
      <circle cx="32.2" cy="28.3" r="1.9" fill="#713f12" />
    </svg>
  `,
};

const ICONO_CHECK_COMPLETO = `
  <span class="icono-check-ok" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M3.5 8.5 L6.5 11.5 L12.5 4.8" stroke="#052e16" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
`;

export function crearInterfaz(alReiniciar, alSiguienteNivel) {
  const vidaTexto = document.getElementById('vida-texto');
  const vidaBarra = document.getElementById('vida-barra');
  const vidaProgress = document.getElementById('vida-progressbar');
  const puertaEstado = document.getElementById('puerta-estado');
  const avisoFlotante = document.getElementById('aviso-flotante');
  const avisoBalon = document.getElementById('aviso-balon');
  const subtituloSala = document.getElementById('subtitulo-sala');
  const listaObjetivos = document.getElementById('lista-objetivos');
  const textoControles = document.getElementById('texto-controles');

  const pantallaFinal = document.getElementById('pantalla-final');
  const finalEtiqueta = document.getElementById('final-etiqueta');
  const finalTitulo = document.getElementById('final-titulo');
  const finalDetalle = document.getElementById('final-detalle');
  const botonReintentar = document.getElementById('boton-reintentar');

  let nivelActivo = CONFIG.niveles.deporte;
  let cuentas = {};
  let filas = {};
  let accionBotonFinal = 'reiniciar';
  let temporizadorAviso = 0;

  function configurarNivel(nivelConfig) {
    nivelActivo = nivelConfig;
    subtituloSala.textContent = nivelConfig.nombre;
    textoControles.textContent = nivelConfig.hudInferior;

    const entradas = Object.entries(nivelConfig.objetivo);
    listaObjetivos.style.setProperty('--num-objetivos', String(entradas.length));
    listaObjetivos.innerHTML = '';
    cuentas = {};
    filas = {};

    for (const [tipo, meta] of entradas) {
      const li = document.createElement('li');
      li.className = 'item-objetivo';
      li.dataset.tipo = tipo;

      const icono = document.createElement('span');
      icono.className = 'item-icono';
      icono.setAttribute('aria-hidden', 'true');
      icono.innerHTML = (ICONOS_ALIMENTOS[tipo] || '') + ICONO_CHECK_COMPLETO;

      const nombre = document.createElement('span');
      nombre.className = 'item-nombre';
      nombre.textContent = nivelConfig.etiquetas[tipo] || tipo;

      const cuenta = document.createElement('span');
      cuenta.className = 'item-cuenta';
      cuenta.id = `cuenta-${tipo}`;
      cuenta.textContent = `0/${meta}`;

      li.append(icono, nombre, cuenta);
      listaObjetivos.appendChild(li);

      cuentas[tipo] = cuenta;
      filas[tipo] = li;
    }
  }

  configurarNivel(CONFIG.niveles.deporte);

  botonReintentar.addEventListener('click', () => {
    if (accionBotonFinal === 'siguiente') {
      alSiguienteNivel?.();
    } else {
      alReiniciar?.();
    }
  });

  function actualizarVida(vida, vidaMaxima) {
    const pct = Math.max(0, Math.min(1, vida / vidaMaxima));
    vidaTexto.textContent = `${Math.ceil(vida)} / ${vidaMaxima}`;
    vidaProgress.setAttribute('aria-valuenow', String(Math.ceil(vida)));
    vidaBarra.style.transform = `scaleX(${pct})`;

    vidaBarra.classList.remove('estado-medio', 'estado-bajo');
    if (vida < 30) {
      vidaBarra.classList.add('estado-bajo');
    } else if (vida < 60) {
      vidaBarra.classList.add('estado-medio');
    }
  }

  function actualizarObjetivos(recolectados, puertaAbierta) {
    for (const [tipo, meta] of Object.entries(nivelActivo.objetivo)) {
      const actual = Math.min(meta, recolectados[tipo] || 0);
      if (cuentas[tipo]) {
        cuentas[tipo].textContent = `${actual}/${meta}`;
      }
      if (filas[tipo]) {
        if (actual >= meta) {
          filas[tipo].classList.add('completo');
        } else {
          filas[tipo].classList.remove('completo');
        }
      }
    }

    if (puertaAbierta) {
      puertaEstado.textContent = 'Puerta abierta';
      puertaEstado.classList.remove('puerta-cerrada');
      puertaEstado.classList.add('puerta-abierta');
    } else {
      puertaEstado.textContent = 'Puerta cerrada';
      puertaEstado.classList.remove('puerta-abierta');
      puertaEstado.classList.add('puerta-cerrada');
    }
  }

  function mostrarAviso(texto, estilo = 'normal', duracion = 1.65) {
    avisoFlotante.textContent = texto;
    avisoFlotante.classList.remove('oculto', 'dano', 'cura');
    if (estilo === 'dano') avisoFlotante.classList.add('dano');
    if (estilo === 'cura') avisoFlotante.classList.add('cura');
    temporizadorAviso = duracion;
  }

  function actualizar(dt) {
    if (temporizadorAviso > 0) {
      temporizadorAviso = Math.max(0, temporizadorAviso - dt);
      if (temporizadorAviso === 0) {
        avisoFlotante.classList.add('oculto');
      }
    }
  }

  function mostrarVictoria(nivelConfig = nivelActivo, tieneSiguiente = false) {
    accionBotonFinal = tieneSiguiente ? 'siguiente' : 'reiniciar';
    finalEtiqueta.textContent = tieneSiguiente ? 'Puerta desbloqueada' : '¡Aventura completada!';
    finalTitulo.textContent = nivelConfig.mensajeVictoria;
    finalTitulo.className = 'modal-titulo victoria';
    finalDetalle.textContent = nivelConfig.detalleVictoria;
    botonReintentar.textContent = nivelConfig.textoBotonVictoria;
    pantallaFinal.classList.remove('oculto');
  }

  function mostrarDerrota(nivelConfig = nivelActivo) {
    accionBotonFinal = 'reiniciar';
    finalEtiqueta.textContent = `Fin de la partida · ${nivelConfig.nombre}`;
    finalTitulo.textContent = CONFIG.mensajes.derrota;
    finalTitulo.className = 'modal-titulo derrota';
    finalDetalle.textContent = 'Tu vida llegó a 0.';
    botonReintentar.textContent = 'Reintentar';
    pantallaFinal.classList.remove('oculto');
  }

  function mostrarAvisoBalon(visible) {
    if (!avisoBalon) return;
    avisoBalon.classList.toggle('oculto', !visible);
  }

  function ocultarFinal() {
    pantallaFinal.classList.add('oculto');
  }

  return {
    configurarNivel,
    actualizarVida,
    actualizarObjetivos,
    mostrarAviso,
    mostrarAvisoBalon,
    actualizar,
    mostrarVictoria,
    mostrarDerrota,
    ocultarFinal,
  };
}
