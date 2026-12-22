import * as THREE from 'three';
import { CONFIG } from './config.js';

const TEMAS_AUTOBUS = {
  deporte: {
    carroceria: 0x2563eb,
    techo: 0xf8fafc,
    franja: 0xef4444,
    etiqueta: 'ESTADIO',
    colorCartel: '#1d4ed8',
    bordeCartel: '#f8fafc',
  },
  colegio: {
    carroceria: 0xfacc15,
    techo: 0xfde047,
    franja: 0x1e293b,
    etiqueta: 'COLEGIO',
    colorCartel: '#ca8a04',
    bordeCartel: '#1e293b',
  },
  excursion: {
    carroceria: 0x15803d,
    techo: 0xfef3c7,
    franja: 0xd97706,
    etiqueta: 'MONTAÑA',
    colorCartel: '#14532d',
    bordeCartel: '#fef3c7',
  },
};

function crearTexturaCartel(texto, colorFondo, colorBorde) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = colorFondo;
  ctx.fillRect(0, 0, 256, 96);

  ctx.strokeStyle = colorBorde;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 84);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 36px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(texto, 128, 36);

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PARADA BUS', 128, 70);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crearTexturaRotuloBus(texto) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 64);

  ctx.fillStyle = '#facc15';
  ctx.font = '800 30px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(texto, 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crearModeloAutobus(texturaSombra) {
  const raiz = new THREE.Group();

  const matCarroceria = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.36,
    metalness: 0.14,
  });
  const matTecho = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.44,
    metalness: 0.08,
  });
  const matFranja = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.38,
    metalness: 0.1,
  });
  const matChasis = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.72,
    metalness: 0.25,
  });
  const matCromo = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.2,
    metalness: 0.85,
  });
  const matCristal = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.12,
    metalness: 0.3,
    transparent: true,
    opacity: 0.78,
  });
  const matInterior = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.85,
  });
  const matNeumatico = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.88,
  });
  const matFaro = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 0.7,
    roughness: 0.2,
  });
  const matLuzTrasera = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });
  const matRotulo = new THREE.MeshStandardMaterial({
    map: crearTexturaRotuloBus('ESTADIO'),
    roughness: 0.35,
  });

  // Sombra de contacto bajo el autobús
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 2.7),
    new THREE.MeshBasicMaterial({
      map: texturaSombra,
      transparent: true,
      depthWrite: false,
      opacity: 0.68,
    })
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.set(0, 0.02, 0);
  raiz.add(sombra);

  // Cuerpo suspendido (permite bote sutil de motor y suspensión)
  const chasisGrupo = new THREE.Group();
  raiz.add(chasisGrupo);

  // Bastidor inferior oscuro
  const base = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.28, 1.88), matChasis);
  base.position.y = 0.56;
  base.castShadow = true;
  chasisGrupo.add(base);

  // Volumen principal de la carrocería (orientado avanzando hacia +X)
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(4.42, 1.38, 1.82), matCarroceria);
  cuerpo.position.y = 1.34;
  cuerpo.castShadow = true;
  cuerpo.receiveShadow = true;
  chasisGrupo.add(cuerpo);

  // Interior oscuro tras las ventanas
  const interior = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.62, 1.66), matInterior);
  interior.position.set(-0.08, 1.56, 0);
  chasisGrupo.add(interior);

  // Franja decorativa lateral
  const franja = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.16, 1.86), matFranja);
  franja.position.y = 1.04;
  chasisGrupo.add(franja);

  // Techo redondeado
  const techo = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.22, 1.78), matTecho);
  techo.position.y = 2.1;
  techo.castShadow = true;
  chasisGrupo.add(techo);

  const cupula = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 1.15), matTecho);
  cupula.position.set(-0.4, 2.24, 0);
  chasisGrupo.add(cupula);

  // Portaequipajes en el techo (visible sobre todo en Día de Excursión)
  const portaequipajes = new THREE.Group();
  const marcoPorta = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.3), matChasis);
  marcoPorta.position.set(-0.5, 2.26, 0);
  const maleta1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.28, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65 })
  );
  maleta1.position.set(-0.9, 2.42, -0.18);
  const maleta2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.24, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 })
  );
  maleta2.position.set(-0.2, 2.4, 0.22);
  portaequipajes.add(marcoPorta, maleta1, maleta2);
  portaequipajes.visible = false;
  chasisGrupo.add(portaequipajes);

  // Parabrisas frontal (+X)
  const parabrisas = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.66, 1.6), matCristal);
  parabrisas.position.set(2.21, 1.56, 0);
  chasisGrupo.add(parabrisas);

  // Rótulo superior del destino
  const rotuloFrontal = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 1.18), matRotulo);
  rotuloFrontal.position.set(2.21, 2.02, 0);
  const rotuloLateral = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.24, 0.04), matRotulo);
  rotuloLateral.position.set(0.45, 2.02, 0.92);
  chasisGrupo.add(rotuloFrontal, rotuloLateral);

  // Ventanas laterales (lado +Z mirando a cámara, dejando espacio para la puerta en x = 1.45)
  for (const wx of [-1.45, -0.55, 0.35]) {
    const ventanaFrente = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.58, 0.06), matCristal);
    ventanaFrente.position.set(wx, 1.58, 0.91);
    const ventanaFondo = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.58, 0.06), matCristal);
    ventanaFondo.position.set(wx, 1.58, -0.91);
    chasisGrupo.add(ventanaFrente, ventanaFondo);
  }
  const ventanaTrasera = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.58, 1.42), matCristal);
  ventanaTrasera.position.set(-2.21, 1.58, 0);
  chasisGrupo.add(ventanaTrasera);

  // Ventana derecha frontal (lado -Z)
  const ventanaDerFront = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.58, 0.06), matCristal);
  ventanaDerFront.position.set(1.38, 1.58, -0.91);
  chasisGrupo.add(ventanaDerFront);

  // Hueco oscuro y puerta abatible en el lado +Z (de cara a la cámara, x = 1.42)
  const huecoPuerta = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.24, 0.1), matInterior);
  huecoPuerta.position.set(1.42, 1.22, 0.88);
  const escalon = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.1, 0.24), matCromo);
  escalon.position.set(1.42, 0.58, 0.96);
  chasisGrupo.add(huecoPuerta, escalon);

  const pivotePuerta = new THREE.Group();
  pivotePuerta.position.set(1.81, 1.22, 0.93);
  const hojaPuerta = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.22, 0.08), matCarroceria);
  hojaPuerta.position.set(-0.38, 0, 0);
  const cristalPuerta = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.54, 0.095), matCristal);
  cristalPuerta.position.set(-0.38, 0.28, 0);
  const tiraPuerta = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.09), matFranja);
  tiraPuerta.position.set(-0.38, -0.18, 0);
  pivotePuerta.add(hojaPuerta, cristalPuerta, tiraPuerta);
  chasisGrupo.add(pivotePuerta);

  // Parachoques delantero y trasero
  const parachoquesDel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 1.98), matCromo);
  parachoquesDel.position.set(2.26, 0.54, 0);
  const parachoquesTras = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 1.98), matCromo);
  parachoquesTras.position.set(-2.26, 0.54, 0);
  chasisGrupo.add(parachoquesDel, parachoquesTras);

  // Faros delanteros y luces traseras
  for (const lz of [-0.66, 0.66]) {
    const faro = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12), matFaro);
    faro.rotation.z = Math.PI / 2;
    faro.position.set(2.24, 0.84, lz);
    chasisGrupo.add(faro);

    const luzTras = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.26), matLuzTrasera);
    luzTras.position.set(-2.24, 0.84, lz);
    chasisGrupo.add(luzTras);
  }

  // Espejos retrovisores
  for (const lado of [-1, 1]) {
    const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.22), matChasis);
    soporte.position.set(2.14, 1.48, lado * 0.98);
    const espejo = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.12), matChasis);
    espejo.position.set(2.14, 1.4, lado * 1.1);
    chasisGrupo.add(soporte, espejo);
  }

  // 4 ruedas giratorias
  const ruedas = [];
  for (const [rx, rz] of [
    [-1.32, 0.94],
    [-1.32, -0.94],
    [1.32, 0.94],
    [1.32, -0.94],
  ]) {
    const ruedaGrupo = new THREE.Group();
    ruedaGrupo.position.set(rx, 0.42, rz);

    const neumatico = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 20), matNeumatico);
    neumatico.rotation.x = Math.PI / 2;
    neumatico.castShadow = true;

    const llanta = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 16), matCromo);
    llanta.rotation.x = Math.PI / 2;

    const tuerca = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 10), matChasis);
    tuerca.rotation.x = Math.PI / 2;

    ruedaGrupo.add(neumatico, llanta, tuerca);
    raiz.add(ruedaGrupo);
    ruedas.push(ruedaGrupo);
  }

  // Señal de parada de autobús situada al lado del inicio del nivel
  const paradaGrupo = new THREE.Group();
  const baseParada = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.14, 14), matChasis);
  baseParada.position.y = 0.07;
  const posteParada = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.55, 10), matCromo);
  posteParada.position.y = 1.32;
  posteParada.castShadow = true;
  const matCartelParada = new THREE.MeshStandardMaterial({
    map: crearTexturaCartel('ESTADIO', '#1d4ed8', '#f8fafc'),
    roughness: 0.4,
  });
  const cartelParada = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.48, 0.08), matCartelParada);
  cartelParada.position.set(0, 2.55, 0);
  cartelParada.rotation.y = Math.PI / 4;
  cartelParada.castShadow = true;
  paradaGrupo.add(baseParada, posteParada, cartelParada);
  paradaGrupo.position.set(-3.4, 0, 4.05);

  return {
    raiz,
    chasisGrupo,
    pivotePuerta,
    ruedas,
    portaequipajes,
    matCarroceria,
    matTecho,
    matFranja,
    matRotulo,
    matCartelParada,
    paradaGrupo,
  };
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t) {
  return t * t * t;
}

export function crearSistemaAutobus(scene, texturaSombra) {
  const modelo = crearModeloAutobus(texturaSombra);
  modelo.raiz.visible = false;
  modelo.paradaGrupo.visible = false;
  scene.add(modelo.raiz);
  scene.add(modelo.paradaGrupo);

  let activo = false;
  let tiempo = 0;
  let jugadorRef = null;
  let alTerminarCb = null;
  let puertaProgreso = 0;

  // Carril z = 5.0 para quedar libre de plataformas en excursión (z <= 3.8) y delante de porterías
  const carrilZ = 5.0;
  const xEntrada = -16.8;
  const xParada = -1.42; // Puerta (local x = 1.42) alineada en x = 0
  const xSalida = 16.8;

  function aplicarTema(nivelId) {
    const tema = TEMAS_AUTOBUS[nivelId] || TEMAS_AUTOBUS.deporte;
    modelo.matCarroceria.color.setHex(tema.carroceria);
    modelo.matTecho.color.setHex(tema.techo);
    modelo.matFranja.color.setHex(tema.franja);
    modelo.portaequipajes.visible = nivelId === 'excursion';

    const oldRotulo = modelo.matRotulo.map;
    modelo.matRotulo.map = crearTexturaRotuloBus(tema.etiqueta);
    modelo.matRotulo.needsUpdate = true;
    oldRotulo?.dispose?.();

    const oldCartel = modelo.matCartelParada.map;
    modelo.matCartelParada.map = crearTexturaCartel(tema.etiqueta, tema.colorCartel, tema.bordeCartel);
    modelo.matCartelParada.needsUpdate = true;
    oldCartel?.dispose?.();
  }

  function iniciarLlegada(nivelId, jugador, alTerminar) {
    aplicarTema(nivelId);
    jugadorRef = jugador;
    alTerminarCb = alTerminar;
    tiempo = 0;
    puertaProgreso = 0;
    activo = true;

    modelo.raiz.visible = true;
    modelo.raiz.position.set(xEntrada, 0, carrilZ);
    modelo.raiz.scale.setScalar(0.01);
    modelo.pivotePuerta.rotation.y = 0;

    modelo.paradaGrupo.visible = true;
    modelo.paradaGrupo.scale.setScalar(0.01);

    // Foody viaja dentro del autobús hasta que se abre la puerta
    jugadorRef.modelo.raiz.visible = false;
    jugadorRef.estado.posicion.set(0, 0, CONFIG.jugador.inicioZ);
  }

  function cancelar() {
    activo = false;
    modelo.raiz.visible = false;
    modelo.paradaGrupo.visible = false;
    alTerminarCb = null;
  }

  function actualizar(dt) {
    if (!activo || !jugadorRef) return;
    tiempo += dt;

    let velX = 0;
    let busX = xParada;
    let busEscala = 1;
    let paradaEscala = 1;
    let puertaObjetivo = 0;

    // 1. Entrada y frenada suave hasta la parada (0.0 -> 1.65s)
    if (tiempo < 1.65) {
      const t = tiempo / 1.65;
      const p = easeOutCubic(t);
      const prevX = modelo.raiz.position.x;
      busX = THREE.MathUtils.lerp(xEntrada, xParada, p);
      velX = (busX - prevX) / Math.max(0.001, dt);
      busEscala = THREE.MathUtils.clamp(t / 0.22, 0.01, 1);
      paradaEscala = THREE.MathUtils.clamp(t / 0.25, 0.01, 1);
      puertaObjetivo = 0;
    }
    // 2. Apertura de puerta (1.65 -> 2.1s)
    else if (tiempo < 2.1) {
      busX = xParada;
      puertaObjetivo = 1;
    }
    // 3. Foody baja del autobús hacia el frente (2.1 -> 2.95s)
    else if (tiempo < 2.95) {
      busX = xParada;
      puertaObjetivo = 1;
      const t = (tiempo - 2.1) / 0.85;
      jugadorRef.modelo.raiz.visible = true;
      const posZ = THREE.MathUtils.lerp(5.85, 6.95, easeOutCubic(t));
      const arcoY = Math.sin(t * Math.PI) * 0.65;
      const yBase = THREE.MathUtils.lerp(0.55, 0, t);
      jugadorRef.estado.posicion.set(0, Math.max(0, yBase + arcoY * (1 - t * 0.35)), posZ);
      jugadorRef.modelo.raiz.rotation.y = Math.PI * 0.22;
      jugadorRef.modelo.sombra.position.y = 0.02 - jugadorRef.estado.posicion.y;
      jugadorRef.modelo.sombra.scale.setScalar(Math.max(0.6, 1 - jugadorRef.estado.posicion.y * 0.25));
      jugadorRef.modelo.brazoIzq.rotation.x = -0.45;
      jugadorRef.modelo.brazoDer.rotation.x = -0.45;
      jugadorRef.modelo.piernaIzq.rotation.x = Math.sin(t * Math.PI) * 0.55;
      jugadorRef.modelo.piernaDer.rotation.x = -Math.sin(t * Math.PI) * 0.35;
    }
    // 4. Cierre de puerta y partida del autobús (2.95 -> 4.25s)
    else if (tiempo < 4.25) {
      puertaObjetivo = 0;
      const t = (tiempo - 2.95) / 1.3;
      const prevX = modelo.raiz.position.x;
      if (t < 0.22) {
        busX = xParada;
      } else {
        const tm = (t - 0.22) / 0.78;
        busX = THREE.MathUtils.lerp(xParada, xSalida, easeInCubic(tm));
        velX = (busX - prevX) / Math.max(0.001, dt);
        busEscala = tm > 0.78 ? THREE.MathUtils.clamp((1 - tm) / 0.22, 0.01, 1) : 1;
        paradaEscala = tm > 0.7 ? THREE.MathUtils.clamp((1 - tm) / 0.3, 0.01, 1) : 1;
      }
      // Foody aterriza firme y saluda feliz mientras sale el autobús
      jugadorRef.estado.posicion.set(0, 0, 6.95);
      jugadorRef.modelo.sombra.position.y = 0.02;
      jugadorRef.modelo.sombra.scale.setScalar(1);
      jugadorRef.modelo.raiz.rotation.y = Math.PI * 0.25;
      jugadorRef.modelo.piernaIzq.rotation.x = THREE.MathUtils.damp(jugadorRef.modelo.piernaIzq.rotation.x, 0, 12, dt);
      jugadorRef.modelo.piernaDer.rotation.x = THREE.MathUtils.damp(jugadorRef.modelo.piernaDer.rotation.x, 0, 12, dt);
      jugadorRef.modelo.brazoIzq.rotation.x = THREE.MathUtils.damp(jugadorRef.modelo.brazoIzq.rotation.x, 0, 10, dt);
      jugadorRef.modelo.brazoDer.rotation.x = -0.5 + Math.sin(tiempo * 12) * 0.32;
    }
    // 5. Foody camina hacia la posición inicial exacta del nivel (4.25 -> 4.75s)
    else if (tiempo < 4.75) {
      modelo.raiz.visible = false;
      modelo.paradaGrupo.visible = false;
      const t = (tiempo - 4.25) / 0.5;
      const z = THREE.MathUtils.lerp(6.95, CONFIG.jugador.inicioZ, easeOutCubic(t));
      jugadorRef.estado.posicion.set(CONFIG.jugador.inicioX, 0, z);
      jugadorRef.modelo.raiz.rotation.y = THREE.MathUtils.damp(jugadorRef.modelo.raiz.rotation.y, Math.PI, 12, dt);
      const paso = Math.sin(tiempo * 15) * 0.65;
      jugadorRef.modelo.piernaIzq.rotation.x = paso;
      jugadorRef.modelo.piernaDer.rotation.x = -paso;
      jugadorRef.modelo.brazoIzq.rotation.x = -paso * 0.7;
      jugadorRef.modelo.brazoDer.rotation.x = paso * 0.7;
    }
    // 6. Fin de la escena: el jugador toma el control
    else {
      activo = false;
      modelo.raiz.visible = false;
      modelo.paradaGrupo.visible = false;
      jugadorRef.estado.posicion.set(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);
      jugadorRef.modelo.raiz.rotation.y = Math.PI;
      jugadorRef.modelo.piernaIzq.rotation.x = 0;
      jugadorRef.modelo.piernaDer.rotation.x = 0;
      jugadorRef.modelo.brazoIzq.rotation.x = 0;
      jugadorRef.modelo.brazoDer.rotation.x = 0;
      jugadorRef.modelo.cuerpo.position.y = 0;
      const cb = alTerminarCb;
      alTerminarCb = null;
      cb?.();
      return;
    }

    modelo.raiz.position.set(busX, 0, carrilZ);
    modelo.raiz.scale.setScalar(busEscala);
    modelo.paradaGrupo.scale.setScalar(paradaEscala);

    // Bote suave de motor
    modelo.chasisGrupo.position.y = Math.sin(tiempo * 22) * (Math.abs(velX) > 0.2 ? 0.032 : 0.014);

    // Giro realista de las 4 ruedas según desplazamiento en +X
    const deltaAng = (velX * dt) / 0.42;
    for (const r of modelo.ruedas) {
      r.rotation.z -= deltaAng;
    }

    // Animación suave de la puerta hacia fuera (+Z)
    puertaProgreso = THREE.MathUtils.damp(puertaProgreso, puertaObjetivo, 10, dt);
    modelo.pivotePuerta.rotation.y = puertaProgreso * 1.48;
  }

  return {
    iniciarLlegada,
    actualizar,
    cancelar,
    estaActivo: () => activo,
  };
}
