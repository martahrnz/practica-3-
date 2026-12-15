export const CONFIG = {
  escenario: {
    anchoCampo: 36,
    largoCampo: 24,
    mitadAncho: 18,
    mitadLargo: 12,
    porterias: {
      anchoBoca: 6,
      profundidad: 2.2,
      altura: 2.6,
      radioPoste: 0.14,
    },
    pelotas: [
      { x: 0, z: 0 },
      { x: -12.5, z: -2.2 },
      { x: 12.5, z: 2.4 },
      { x: -8.5, z: 8.5 },
      { x: 9.2, z: -8.2 },
    ],
    puerta: {
      x: 0,
      z: -12.35,
      ancho: 3.6,
      altura: 3.4,
      radioActivacion: 2.25,
    },
  },

  camara: {
    frustumSize: 18,
    offsetX: 16,
    offsetY: 16.5,
    offsetZ: 16,
    suavizado: 7.5,
  },

  jugador: {
    vidaInicial: 50,
    vidaMaxima: 100,
    velocidad: 7.6,
    radioColision: 0.55,
    inicioX: 0,
    inicioZ: 5.5,
    invulnerabilidadAlimento: 0.65,
  },

  objetivo: {
    agua: 2,
    pollo: 1,
    refresco: 1,
    pan: 1,
  },

  alimentos: {
    radioRecoleccion: 0.52,
    radioPeligro: 0.52,
    danoPeligro: 10, // Chocolate o yogur resta 10 puntos de vida cada toque
    curaRefresco: 50, // Refresco suma 50 puntos de vida si el personaje tiene menos de 30
    umbralVidaRefresco: 30, // Solo cuando el personaje tiene menos de 30 puntos de vida
    empujePeligro: 1.6,
    alturaCaidaInicial: 14,
    velocidadCaida: 7.4,
    intervaloCaidaPeligro: 2.1,
    maxPeligrosActivos: 7,
    tiempoEnSueloPeligro: 8.5,
    aparicionesIniciales: [
      { tipo: 'agua', x: -13.5, z: -7.5 },
      { tipo: 'agua', x: 13.5, z: 7.5 },
      { tipo: 'pollo', x: 0, z: -1.8 },
      { tipo: 'pan', x: -6.2, z: -3.2 },
    ],
    tiposPeligro: ['chocolate', 'yogur'],
    refrescos: {
      cantidad: 3,
      curaBarra: 10,
      cura: 50,
      penalizacionBase: 10,
      umbralVida: 30,
      radio: 0.52,
      velocidadCaida: 6.5,
      primerRetraso: 2.0,
      intervaloCaida: 4.2,
    },
    hamburguesas: {
      cantidad: 5,
      dano: 10,
      radio: 0.54,
      velocidadCaida: 6.5,
      primerRetraso: 1.6,
      intervaloCaida: 3.3,
    },
    consumoBarra: {
      cura: 10,
      penalizacionBase: 10,
      extrasPrimerRetraso: 2.5,
      extrasIntervalo: 3.1,
      extrasTipos: ['pollo', 'pan', 'agua', 'pollo', 'pan', 'agua'],
    },
  },

  mensajes: {
    victoria: '¡Has superado el día del deporte!',
    derrota: 'Has caído',
  },
};
