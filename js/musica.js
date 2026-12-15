// Música de fondo procedural apta para niños (Web Audio API)

function midiAFrec(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const TEMAS = {
  deporte: {
    duracionPaso: 0.24, // ~125 BPM (corcheas)
    melodia: [
      72, 0, 76, 79, 81, 79, 76, 0,
      77, 76, 74, 72, 74, 0, 67, 0,
      72, 0, 76, 79, 84, 81, 79, 76,
      77, 74, 76, 72, 74, 79, 72, 0,
    ],
    bajo: [
      48, 0, 55, 0, 48, 0, 55, 0,
      53, 0, 48, 0, 43, 0, 55, 0,
      48, 0, 55, 0, 45, 0, 52, 0,
      53, 0, 43, 0, 48, 55, 48, 0,
    ],
    acordes: [
      [60, 64, 67], null, null, null, [60, 64, 67], null, null, null,
      [65, 69, 72], null, null, null, [55, 59, 62], null, null, null,
      [60, 64, 67], null, null, null, [57, 60, 64], null, null, null,
      [65, 69, 72], null, [55, 59, 62], null, [60, 64, 67], null, null, null,
    ],
  },
  colegio: {
    duracionPaso: 0.225, // ~133 BPM (recreo alegre)
    melodia: [
      79, 83, 86, 83, 81, 79, 76, 0,
      76, 79, 84, 81, 79, 78, 74, 0,
      79, 81, 83, 86, 83, 79, 76, 79,
      81, 78, 79, 76, 74, 78, 79, 0,
    ],
    bajo: [
      43, 0, 50, 0, 43, 0, 52, 0,
      48, 0, 55, 0, 50, 0, 45, 0,
      43, 0, 50, 0, 52, 0, 48, 0,
      45, 0, 50, 0, 43, 50, 43, 0,
    ],
    acordes: [
      [67, 71, 74], null, null, null, [67, 71, 74], null, [64, 67, 71], null,
      [60, 64, 67], null, null, null, [62, 66, 69], null, null, null,
      [67, 71, 74], null, null, null, [64, 67, 71], null, [60, 64, 67], null,
      [57, 60, 64], null, [62, 66, 69], null, [67, 71, 74], null, null, null,
    ],
  },
  excursion: {
    duracionPaso: 0.215, // ~139 BPM (aventura saltarina)
    melodia: [
      77, 0, 81, 84, 86, 84, 81, 77,
      82, 81, 79, 77, 79, 81, 79, 0,
      77, 81, 84, 89, 86, 84, 81, 77,
      79, 82, 81, 77, 79, 72, 77, 0,
    ],
    bajo: [
      53, 0, 48, 0, 53, 0, 48, 0,
      46, 0, 53, 0, 48, 0, 55, 0,
      53, 0, 48, 0, 50, 0, 57, 0,
      46, 0, 48, 0, 53, 48, 53, 0,
    ],
    acordes: [
      [65, 69, 72], null, null, null, [65, 69, 72], null, null, null,
      [58, 62, 65], null, null, null, [60, 64, 67], null, null, null,
      [65, 69, 72], null, null, null, [62, 65, 69], null, null, null,
      [58, 62, 65], null, [60, 64, 67], null, [65, 69, 72], null, null, null,
    ],
  },
};

export function crearMusicaFondo() {
  let ctx = null;
  let salidaPrincipal = null;
  let nivelActual = 'deporte';
  let activa = false;
  let pasoActual = 0;
  let proximoTiempo = 0;
  let idIntervalo = 0;
  let bufferRuido = null;

  const VOLUMEN_FONDO = 0.22;

  function asegurarContexto() {
    if (ctx) return ctx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;

    ctx = new Ctx();
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.value = 2800;

    salidaPrincipal = ctx.createGain();
    salidaPrincipal.gain.value = 0;

    filtro.connect(salidaPrincipal);
    salidaPrincipal.connect(ctx.destination);
    salidaPrincipal._entrada = filtro;

    // Ruido suave breve para un pulso rítmico tipo maraca
    const tam = Math.floor(ctx.sampleRate * 0.045);
    bufferRuido = ctx.createBuffer(1, tam, ctx.sampleRate);
    const datos = bufferRuido.getChannelData(0);
    for (let i = 0; i < tam; i++) {
      datos[i] = (Math.random() * 2 - 1) * (1 - i / tam);
    }

    return ctx;
  }

  function tocarXilofono(midi, tiempo, duracion) {
    if (!ctx || !salidaPrincipal) return;
    const frec = midiAFrec(midi);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frec, tiempo);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frec * 2, tiempo);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, tiempo);
    g1.gain.linearRampToValueAtTime(0.16, tiempo + 0.012);
    g1.gain.exponentialRampToValueAtTime(0.0008, tiempo + duracion * 0.95);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, tiempo);
    g2.gain.linearRampToValueAtTime(0.035, tiempo + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0005, tiempo + duracion * 0.45);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(salidaPrincipal._entrada);
    g2.connect(salidaPrincipal._entrada);

    osc1.start(tiempo);
    osc2.start(tiempo);
    osc1.stop(tiempo + duracion);
    osc2.stop(tiempo + duracion * 0.5);
  }

  function tocarBajo(midi, tiempo, duracion) {
    if (!ctx || !salidaPrincipal) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(midiAFrec(midi), tiempo);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, tiempo);
    gain.gain.linearRampToValueAtTime(0.14, tiempo + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, tiempo + duracion * 0.92);

    osc.connect(gain);
    gain.connect(salidaPrincipal._entrada);
    osc.start(tiempo);
    osc.stop(tiempo + duracion);
  }

  function tocarAcorde(notas, tiempo, duracion) {
    if (!ctx || !salidaPrincipal) return;
    for (const midi of notas) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiAFrec(midi), tiempo);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, tiempo);
      gain.gain.linearRampToValueAtTime(0.036, tiempo + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0006, tiempo + duracion);

      osc.connect(gain);
      gain.connect(salidaPrincipal._entrada);
      osc.start(tiempo);
      osc.stop(tiempo + duracion);
    }
  }

  function tocarMaraca(tiempo, acento) {
    if (!ctx || !salidaPrincipal || !bufferRuido) return;
    const src = ctx.createBufferSource();
    src.buffer = bufferRuido;

    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.value = acento ? 3200 : 2400;
    filtro.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(acento ? 0.045 : 0.022, tiempo);
    gain.gain.exponentialRampToValueAtTime(0.0005, tiempo + 0.042);

    src.connect(filtro);
    filtro.connect(gain);
    gain.connect(salidaPrincipal._entrada);
    src.start(tiempo);
  }

  function programarPaso(tiempo) {
    const tema = TEMAS[nivelActual] || TEMAS.deporte;
    const total = tema.melodia.length;
    const idx = pasoActual % total;

    const notaMelodia = tema.melodia[idx];
    if (notaMelodia > 0) {
      tocarXilofono(notaMelodia, tiempo, tema.duracionPaso * 1.45);
    }

    const notaBajo = tema.bajo[idx];
    if (notaBajo > 0) {
      tocarBajo(notaBajo, tiempo, tema.duracionPaso * 1.6);
    }

    const acorde = tema.acordes[idx];
    if (acorde) {
      tocarAcorde(acorde, tiempo, tema.duracionPaso * 2.6);
    }

    if (idx % 2 === 1) {
      tocarMaraca(tiempo, idx % 4 === 3);
    }

    pasoActual = (idx + 1) % total;
  }

  function planificar() {
    if (!activa || !ctx || ctx.state !== 'running' || document.hidden) return;
    const tema = TEMAS[nivelActual] || TEMAS.deporte;
    const ahora = ctx.currentTime;
    if (proximoTiempo < ahora - 0.25) {
      proximoTiempo = ahora + 0.04;
    }
    while (proximoTiempo < ahora + 0.22) {
      programarPaso(proximoTiempo);
      proximoTiempo += tema.duracionPaso;
    }
  }

  function iniciarPlanificador() {
    if (idIntervalo) return;
    idIntervalo = window.setInterval(planificar, 75);
  }

  function desbloquearAudio() {
    if (!activa) return;
    const c = asegurarContexto();
    if (!c) return;
    const arrancar = () => {
      if (!activa || !ctx) return;
      proximoTiempo = Math.max(proximoTiempo, ctx.currentTime + 0.04);
      salidaPrincipal.gain.cancelScheduledValues(ctx.currentTime);
      salidaPrincipal.gain.setTargetAtTime(VOLUMEN_FONDO, ctx.currentTime, 0.12);
      iniciarPlanificador();
      planificar();
    };
    if (c.state === 'suspended') {
      c.resume().then(arrancar).catch(() => {});
    } else {
      arrancar();
    }
  }

  function alInteractuar() {
    desbloquearAudio();
  }

  function alCambiarVisibilidad() {
    if (!ctx) return;
    if (document.hidden) {
      if (ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    } else if (activa) {
      desbloquearAudio();
    }
  }

  window.addEventListener('keydown', alInteractuar, { passive: true });
  window.addEventListener('pointerdown', alInteractuar, { passive: true });
  window.addEventListener('touchstart', alInteractuar, { passive: true });
  document.addEventListener('visibilitychange', alCambiarVisibilidad);

  function reproducirNivel(nivelId) {
    const nuevoNivel = TEMAS[nivelId] ? nivelId : 'deporte';
    if (nuevoNivel !== nivelActual) {
      nivelActual = nuevoNivel;
      pasoActual = 0;
    }
    activa = true;
    desbloquearAudio();
  }

  function pausar() {
    activa = false;
    if (ctx && salidaPrincipal) {
      salidaPrincipal.gain.cancelScheduledValues(ctx.currentTime);
      salidaPrincipal.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    }
  }

  function detener() {
    pausar();
    if (idIntervalo) {
      clearInterval(idIntervalo);
      idIntervalo = 0;
    }
    window.removeEventListener('keydown', alInteractuar);
    window.removeEventListener('pointerdown', alInteractuar);
    window.removeEventListener('touchstart', alInteractuar);
    document.removeEventListener('visibilitychange', alCambiarVisibilidad);
    if (ctx && ctx.state !== 'closed') {
      ctx.close().catch(() => {});
    }
  }

  return {
    reproducirNivel,
    pausar,
    detener,
  };
}
