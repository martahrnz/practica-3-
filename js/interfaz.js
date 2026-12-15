import { CONFIG } from './config.js';

export function crearInterfaz(onReintentar) {
  const vidaTexto = document.getElementById('vida-texto');
  const vidaBarra = document.getElementById('vida-barra');
  const vidaProgress = document.getElementById('vida-progressbar');
  const puertaEstado = document.getElementById('puerta-estado');
  const avisoFlotante = document.getElementById('aviso-flotante');

  const pantallaFinal = document.getElementById('pantalla-final');
  const finalEtiqueta = document.getElementById('final-etiqueta');
  const finalTitulo = document.getElementById('final-titulo');
  const finalDetalle = document.getElementById('final-detalle');
  const botonReintentar = document.getElementById('boton-reintentar');

  const cuentas = {
    agua: document.getElementById('cuenta-agua'),
    pollo: document.getElementById('cuenta-pollo'),
    refresco: document.getElementById('cuenta-refresco'),
    pan: document.getElementById('cuenta-pan'),
  };

  const filas = {
    agua: document.querySelector('[data-tipo="agua"]'),
    pollo: document.querySelector('[data-tipo="pollo"]'),
    refresco: document.querySelector('[data-tipo="refresco"]'),
    pan: document.querySelector('[data-tipo="pan"]'),
  };

  let temporizadorAviso = 0;

  botonReintentar.addEventListener('click', () => {
    onReintentar?.();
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
    for (const [tipo, meta] of Object.entries(CONFIG.objetivo)) {
      const actual = Math.min(meta, recolectados[tipo] || 0);
      cuentas[tipo].textContent = `${actual}/${meta}`;
      if (actual >= meta) {
        filas[tipo].classList.add('completo');
      } else {
        filas[tipo].classList.remove('completo');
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

  function mostrarAviso(texto, estilo = 'normal') {
    avisoFlotante.textContent = texto;
    avisoFlotante.classList.remove('oculto', 'dano', 'cura');
    if (estilo === 'dano') avisoFlotante.classList.add('dano');
    if (estilo === 'cura') avisoFlotante.classList.add('cura');
    temporizadorAviso = 1.65;
  }

  function actualizar(dt) {
    if (temporizadorAviso > 0) {
      temporizadorAviso = Math.max(0, temporizadorAviso - dt);
      if (temporizadorAviso === 0) {
        avisoFlotante.classList.add('oculto');
      }
    }
  }

  function mostrarVictoria() {
    finalEtiqueta.textContent = 'Puerta desbloqueada';
    finalTitulo.textContent = CONFIG.mensajes.victoria;
    finalTitulo.className = 'modal-titulo victoria';
    finalDetalle.textContent = 'Reuniste todas las provisiones y cruzaste la meta del estadio.';
    botonReintentar.textContent = 'Volver a jugar';
    pantallaFinal.classList.remove('oculto');
  }

  function mostrarDerrota() {
    finalEtiqueta.textContent = 'Fin de la partida';
    finalTitulo.textContent = CONFIG.mensajes.derrota;
    finalTitulo.className = 'modal-titulo derrota';
    finalDetalle.textContent = 'Tu vida llegó a 0 en el campo de fútbol.';
    botonReintentar.textContent = 'Reintentar';
    pantallaFinal.classList.remove('oculto');
  }

  function ocultarFinal() {
    pantallaFinal.classList.add('oculto');
  }

  return {
    actualizarVida,
    actualizarObjetivos,
    mostrarAviso,
    actualizar,
    mostrarVictoria,
    mostrarDerrota,
    ocultarFinal,
  };
}
