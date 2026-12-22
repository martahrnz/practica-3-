let audioCtx = null;

function obtenerContexto() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function reproducirTono(frecInicio, frecFin, duracion, tipo = 'triangle', volumen = 0.09) {
  const ctx = obtenerContexto();
  if (!ctx) return;
  const ahora = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = tipo;
  osc.frequency.setValueAtTime(frecInicio, ahora);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, frecFin), ahora + duracion);

  gain.gain.setValueAtTime(volumen, ahora);
  gain.gain.exponentialRampToValueAtTime(0.001, ahora + duracion);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ahora);
  osc.stop(ahora + duracion);
}

export const Sonido = {
  ataque() {
    reproducirTono(320, 140, 0.1, 'sawtooth', 0.06);
  },
  golpeEsqueleto() {
    reproducirTono(220, 95, 0.14, 'square', 0.08);
  },
  esqueletoDerrotado() {
    reproducirTono(260, 70, 0.28, 'triangle', 0.1);
  },
  recoger() {
    reproducirTono(520, 880, 0.14, 'sine', 0.09);
  },
  curar() {
    reproducirTono(440, 960, 0.24, 'triangle', 0.1);
  },
  dano() {
    reproducirTono(160, 75, 0.18, 'sawtooth', 0.1);
  },
  victoria() {
    reproducirTono(523, 784, 0.25, 'triangle', 0.11);
  },
  derrota() {
    reproducirTono(210, 65, 0.4, 'sawtooth', 0.1);
  },
  chutar() {
    reproducirTono(165, 58, 0.12, 'triangle', 0.14);
    reproducirTono(310, 120, 0.07, 'sine', 0.06);
  },
  aplausos() {
    const ctx = obtenerContexto();
    if (!ctx) return;
    const ahora = ctx.currentTime;
    const duracion = 1.9;
    const bufferSize = Math.floor(ctx.sampleRate * duracion);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Ruido modulado en pequeñas ráfagas que simulan palmas alegres del público
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const envolventeGlobal =
        Math.min(1, t / 0.12) * Math.max(0, 1 - Math.max(0, t - 1.15) / 0.75);
      const palma = 0.45 + 0.55 * Math.pow(Math.abs(Math.sin(t * 28.0 + Math.sin(t * 7.3) * 2.1)), 2);
      const eco = 0.5 + 0.5 * Math.abs(Math.sin(t * 41.0 + 1.2));
      data[i] = (Math.random() * 2 - 1) * envolventeGlobal * (0.55 * palma + 0.45 * eco);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.setValueAtTime(1450, ahora);
    filtro.Q.setValueAtTime(0.85, ahora);

    const ganancia = ctx.createGain();
    ganancia.gain.setValueAtTime(0.24, ahora);

    source.connect(filtro);
    filtro.connect(ganancia);
    ganancia.connect(ctx.destination);
    source.start(ahora);
    source.stop(ahora + duracion);

    // Acorde corto de celebración de gol
    reproducirTono(523.25, 523.25, 0.22, 'triangle', 0.08);
    window.setTimeout(() => reproducirTono(659.25, 659.25, 0.24, 'triangle', 0.08), 90);
    window.setTimeout(() => reproducirTono(783.99, 1046.5, 0.36, 'triangle', 0.09), 180);
  },
};
