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
};
