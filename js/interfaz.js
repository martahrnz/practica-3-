import { CONFIG } from './config.js';

export function crearInterfaz(alReiniciar, alSiguienteNivel) {
  const vidaTexto = document.getElementById('vida-texto');
  const vidaBarra = document.getElementById('vida-barra');
  const vidaProgress = document.getElementById('vida-progressbar');
  const puertaEstado = document.getElementById('puerta-estado');
  const avisoFlotante = document.getElementById('aviso-flotante');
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
      icono.className = `item-icono icono-${tipo}`;
      icono.setAttribute('aria-hidden', 'true');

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

  function ocultarFinal() {
    pantallaFinal.classList.add('oculto');
  }

  return {
    configurarNivel,
    actualizarVida,
    actualizarObjetivos,
    mostrarAviso,
    actualizar,
    mostrarVictoria,
    mostrarDerrota,
    ocultarFinal,
  };
}
