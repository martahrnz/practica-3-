import * as THREE from 'three';
import { CONFIG } from './config.js';

function crearTexturaAguaLago(maxAnisotropia) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0c7c96');
  grad.addColorStop(0.5, '#0ea5b7');
  grad.addColorStop(1, '#086b82');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Ondas turquesa y destellos suaves
  for (let i = 0; i < 42; i++) {
    const x = (i * 73) % 512;
    const y = (i * 39) % 256;
    const len = 36 + (i % 5) * 14;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(224, 247, 255, 0.42)' : 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = i % 3 === 0 ? 3 : 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - 4, x + len, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 1.0);
  tex.anisotropy = maxAnisotropia;
  return tex;
}

function crearTexturaCascada() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, 'rgba(56, 189, 248, 0.72)');
  grad.addColorStop(0.5, 'rgba(186, 230, 253, 0.92)');
  grad.addColorStop(1, 'rgba(14, 165, 233, 0.72)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 36; i++) {
    const x = ((i * 37) % 236) + 10;
    const y = (i * 59) % 512;
    const h = 44 + (i % 4) * 28;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.68)' : 'rgba(224,242,254,0.45)';
    ctx.fillRect(x, y, 6 + (i % 3) * 4, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function crearTexturaSenderoOrilla(esNorte, maxAnisotropia) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Pradera alpina de montaña
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, esNorte ? '#2b7a34' : '#418f40');
  grad.addColorStop(0.5, '#3b8c3b');
  grad.addColorStop(1, esNorte ? '#448540' : '#2a7531');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Manchas de musgo y césped natural
  const tonos = [
    'rgba(22, 84, 34, 0.3)',
    'rgba(92, 178, 74, 0.25)',
    'rgba(48, 128, 48, 0.28)',
    'rgba(116, 166, 78, 0.22)',
  ];
  for (let i = 0; i < 60; i++) {
    const rx = (i * 293) % w;
    const ry = (i * 179) % h;
    const rad = 75 + ((i * 53) % 120);
    ctx.fillStyle = tonos[i % tonos.length];
    ctx.beginPath();
    ctx.ellipse(rx, ry, rad * 1.4, rad * 0.72, (i % 5) * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  // Camino de tierra central conectando con el puente tibetano y la puerta/parada
  ctx.strokeStyle = 'rgba(138, 102, 66, 0.85)';
  ctx.lineWidth = 240;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.bezierCurveTo(w * 0.48, h * 0.35, w * 0.52, h * 0.65, w * 0.5, h);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(176, 140, 96, 0.72)';
  ctx.lineWidth = 148;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 0);
  ctx.bezierCurveTo(w * 0.48, h * 0.35, w * 0.52, h * 0.65, w * 0.5, h);
  ctx.stroke();

  // Sendero lateral hacia los pasos de piedra (oeste y este)
  const yRama = esNorte ? h * 0.78 : h * 0.22;
  ctx.strokeStyle = 'rgba(148, 112, 74, 0.68)';
  ctx.lineWidth = 92;
  ctx.beginPath();
  ctx.moveTo(w * 0.32, yRama);
  ctx.lineTo(w * 0.68, yRama);
  ctx.stroke();

  // Carretera de tierra compactada para el autobús en la orilla sur
  if (!esNorte) {
    ctx.fillStyle = 'rgba(132, 104, 74, 0.72)';
    ctx.fillRect(0, h * 0.09, w, h * 0.21);
    ctx.fillStyle = 'rgba(176, 148, 110, 0.45)';
    ctx.fillRect(0, h * 0.14, w, h * 0.11);
  }

  // Gravilla, trébol y briznas de hierba
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle =
      i % 6 === 0
        ? 'rgba(220, 200, 165, 0.26)'
        : i % 2 === 0
          ? 'rgba(18, 66, 26, 0.18)'
          : 'rgba(116, 198, 92, 0.16)';
    ctx.fillRect(x, y, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropia;
  return tex;
}

function crearTexturaCartelSendero(linea1, linea2) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#5c3818';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 88);

  // Franja amarilla típica de sendero de montaña PR
  ctx.fillStyle = '#facc15';
  ctx.fillRect(14, 16, 16, 64);

  ctx.fillStyle = '#fef9c3';
  ctx.font = '800 28px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(linea1, 140, 36);

  ctx.fillStyle = '#fde68a';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(linea2, 140, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function construirCartelSendero(x, z, rotY, linea1, linea2, matMadera) {
  const g = new THREE.Group();
  const baseRoca = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.32, 0),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true })
  );
  baseRoca.scale.set(1.2, 0.5, 1.1);
  baseRoca.position.y = 0.12;

  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 2.05, 8), matMadera);
  poste.position.y = 1.02;
  poste.castShadow = true;

  const matTabla = new THREE.MeshStandardMaterial({
    map: crearTexturaCartelSendero(linea1, linea2),
    roughness: 0.72,
  });
  const tabla = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.54, 0.09), matTabla);
  tabla.position.set(0, 1.72, 0);
  tabla.castShadow = true;

  g.add(baseRoca, poste, tabla);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function construirArbustoAlpina(x, z, escala, colorHex, conFlores = false) {
  const g = new THREE.Group();
  const matH = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.88, flatShading: true });
  for (const [ox, oy, oz, r] of [
    [0, 0.28, 0, 0.42],
    [-0.28, 0.2, 0.12, 0.3],
    [0.26, 0.22, -0.1, 0.32],
  ]) {
    const b = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), matH);
    b.position.set(ox, oy, oz);
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
  }
  if (conFlores) {
    const coloresFlor = [0xfef08a, 0xf8fafc, 0xc084fc];
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 7, 7),
        new THREE.MeshStandardMaterial({ color: coloresFlor[i % 3], roughness: 0.6 })
      );
      f.position.set(Math.cos(i * 1.7) * 0.28, 0.46 + (i % 2) * 0.08, Math.sin(i * 1.7) * 0.26);
      g.add(f);
    }
  }
  g.position.set(x, 0, z);
  g.scale.setScalar(escala);
  return g;
}

function construirPuenteTibetano() {
  const grupo = new THREE.Group();
  const balanceoGrupo = new THREE.Group();
  grupo.add(balanceoGrupo);

  const matMaderaPoste = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.84 });
  const matTablon = new THREE.MeshStandardMaterial({ color: 0xa46b39, roughness: 0.78 });
  const matTablonOsc = new THREE.MeshStandardMaterial({ color: 0x8b562a, roughness: 0.82 });
  const matCuerda = new THREE.MeshStandardMaterial({ color: 0xd9b37c, roughness: 0.92 });
  const matRocaBase = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true });
  const matHierro = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.65 });

  // 4 torres/pilares de anclaje en ambas orillas sobre bloques de roca
  const posTorres = [
    [-2.15, 3.25],
    [2.15, 3.25],
    [-2.15, -3.25],
    [2.15, -3.25],
  ];
  for (const [tx, tz] of posTorres) {
    const zocalo = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.95, 7), matRocaBase);
    zocalo.position.set(tx, -0.05, tz);
    zocalo.castShadow = true;
    zocalo.receiveShadow = true;

    const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 2.35, 10), matMaderaPoste);
    poste.position.set(tx, 1.15, tz);
    poste.castShadow = true;

    const amarre = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.05, 8, 14), matCuerda);
    amarre.rotation.x = Math.PI / 2;
    amarre.position.set(tx, 1.92, tz);

    const amarreInf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 8, 14), matCuerda);
    amarreInf.rotation.x = Math.PI / 2;
    amarreInf.position.set(tx, 0.42, tz);

    grupo.add(zocalo, poste, amarre, amarreInf);
  }

  // Vigas transversales de entrada en cada extremo
  for (const tz of [-3.25, 3.25]) {
    const viga = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 0.46), matMaderaPoste);
    viga.position.set(0, 0.22, tz);
    viga.castShadow = true;
    viga.receiveShadow = true;
    grupo.add(viga);
  }

  // 15 tablones de madera colgando en ligera catenaria (con pequeños huecos dejando ver el lago)
  const numTablones = 15;
  for (let i = 0; i < numTablones; i++) {
    const t = i / (numTablones - 1); // 0 -> 1
    const z = THREE.MathUtils.lerp(-2.95, 2.95, t);
    const curva = Math.sin(t * Math.PI); // 0 en extremos, 1 en el centro
    const y = 0.29 - curva * 0.04;

    const tablon = new THREE.Mesh(
      new THREE.BoxGeometry(3.85, 0.12, 0.34),
      i % 2 === 0 ? matTablon : matTablonOsc
    );
    tablon.position.set(0, y, z);
    tablon.rotation.z = (i % 3 - 1) * 0.012;
    tablon.castShadow = true;
    tablon.receiveShadow = true;
    balanceoGrupo.add(tablon);
  }

  // Cuerdas laterales (pasamanos superior + cuerda de guía inferior) y cables verticales de sujeción
  for (const lado of [-1, 1]) {
    const xBase = lado * 2.02;
    const xAlto = lado * 2.12;

    const puntosInf = [];
    const puntosSup = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const z = THREE.MathUtils.lerp(-3.25, 3.25, t);
      const comb = Math.sin(t * Math.PI);
      puntosInf.push(new THREE.Vector3(xBase, 0.38 - comb * 0.05, z));
      puntosSup.push(new THREE.Vector3(xAlto, 1.92 - comb * 0.52, z));
    }

    const cuerdaInf = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(puntosInf), 24, 0.055, 8, false),
      matCuerda
    );
    cuerdaInf.castShadow = true;

    const cuerdaSup = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(puntosSup), 24, 0.068, 8, false),
      matCuerda
    );
    cuerdaSup.castShadow = true;

    balanceoGrupo.add(cuerdaInf, cuerdaSup);

    // Cables verticales de sujeción entre pasamanos y tablones
    const curvaSup = new THREE.CatmullRomCurve3(puntosSup);
    const curvaInf = new THREE.CatmullRomCurve3(puntosInf);
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      const pSup = curvaSup.getPoint(t);
      const pInf = curvaInf.getPoint(t);
      const alto = pSup.y - pInf.y;
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, alto, 6), matHierro);
      cable.position.set((pSup.x + pInf.x) / 2, (pSup.y + pInf.y) / 2, pSup.z);
      balanceoGrupo.add(cable);
    }

    // Tirantes de anclaje diagonales desde las torres hacia las orillas
    for (const tz of [-3.25, 3.25]) {
      const pTop = new THREE.Vector3(lado * 2.15, 1.92, tz);
      const pAncla = new THREE.Vector3(lado * 2.55, 0.05, tz + Math.sign(tz) * 1.15);
      const tirante = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(pTop, pAncla), 2, 0.045, 6, false),
        matCuerda
      );
      grupo.add(tirante);
      const estaca = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.35, 7), matMaderaPoste);
      estaca.position.copy(pAncla).setY(0.14);
      grupo.add(estaca);
    }
  }

  return { grupo, balanceoGrupo };
}

export function construirEntornoMontana(
  grupoExcursion,
  grupoDecoradoExcursion,
  grupoPlataformasExcursion,
  colisionadoresExcursion,
  plataformasExcursion,
  maxAnisotropia,
  construirNube
) {
  const { anchoCampo, largoCampo, mitadAncho, mitadLargo } = CONFIG.escenario;

  // --- 1. Suelo dividido en dos orillas de montaña separadas por el lago alpino ---
  const texOrillaNorte = crearTexturaSenderoOrilla(true, maxAnisotropia);
  const texOrillaSur = crearTexturaSenderoOrilla(false, maxAnisotropia);

  const orillaNorte = new THREE.Mesh(
    new THREE.PlaneGeometry(anchoCampo + 3.2, 10.0),
    new THREE.MeshStandardMaterial({ map: texOrillaNorte, roughness: 0.92 })
  );
  orillaNorte.rotation.x = -Math.PI / 2;
  orillaNorte.position.set(0, 0, -8.2);
  orillaNorte.receiveShadow = true;
  grupoExcursion.add(orillaNorte);

  const orillaSur = new THREE.Mesh(
    new THREE.PlaneGeometry(anchoCampo + 3.2, 10.0),
    new THREE.MeshStandardMaterial({ map: texOrillaSur, roughness: 0.92 })
  );
  orillaSur.rotation.x = -Math.PI / 2;
  orillaSur.position.set(0, 0, 8.2);
  orillaSur.receiveShadow = true;
  grupoExcursion.add(orillaSur);

  // Pradera exterior separada para no tapar el lago central
  const matPradera = new THREE.MeshStandardMaterial({ color: 0x266d2c, roughness: 0.95 });
  const praderaNorte = new THREE.Mesh(new THREE.PlaneGeometry(200, 90), matPradera);
  praderaNorte.rotation.x = -Math.PI / 2;
  praderaNorte.position.set(0, -0.04, -48.2);
  praderaNorte.receiveShadow = true;

  const praderaSur = new THREE.Mesh(new THREE.PlaneGeometry(200, 90), matPradera);
  praderaSur.rotation.x = -Math.PI / 2;
  praderaSur.position.set(0, -0.04, 48.2);
  praderaSur.receiveShadow = true;
  grupoDecoradoExcursion.add(praderaNorte, praderaSur);

  // Fondo profundo del valle/lago y paredes rocosas de las orillas
  const lechoLago = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 12),
    new THREE.MeshStandardMaterial({ color: 0x0b3a4a, roughness: 0.96 })
  );
  lechoLago.rotation.x = -Math.PI / 2;
  lechoLago.position.set(0, -0.95, 0);
  grupoDecoradoExcursion.add(lechoLago);

  const matAcantilado = new THREE.MeshStandardMaterial({
    color: 0x566573,
    roughness: 0.92,
    flatShading: true,
  });
  const matMusgo = new THREE.MeshStandardMaterial({
    color: 0x3b8a3e,
    roughness: 0.88,
    flatShading: true,
  });
  for (const sz of [-3.2, 3.2]) {
    const muro = new THREE.Mesh(new THREE.BoxGeometry(200, 1.05, 0.7), matAcantilado);
    muro.position.set(0, -0.52, sz + Math.sign(sz) * 0.35);
    muro.receiveShadow = true;
    grupoDecoradoExcursion.add(muro);

    // Piedras escalonadas a lo largo del borde del agua
    for (let rx = -17.2; rx <= 17.2; rx += 3.2) {
      if (Math.abs(rx) < 2.3) continue; // Deja libre el puente
      const piedra = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + (Math.abs(rx * 13) % 3) * 0.12, 0), matAcantilado);
      piedra.scale.set(1.5, 0.55, 1.0);
      piedra.position.set(rx, -0.18, sz);
      piedra.rotation.y = rx * 0.4;
      piedra.receiveShadow = true;
      grupoDecoradoExcursion.add(piedra);
    }
  }

  // --- 2. Lago alpino turquesa animado ---
  const texturaAgua = crearTexturaAguaLago(maxAnisotropia);
  const aguaLago = new THREE.Mesh(
    new THREE.PlaneGeometry(190, 6.8),
    new THREE.MeshStandardMaterial({
      map: texturaAgua,
      color: 0x22b8cf,
      roughness: 0.16,
      metalness: 0.18,
      transparent: true,
      opacity: 0.86,
    })
  );
  aguaLago.rotation.x = -Math.PI / 2;
  aguaLago.position.set(0, -0.34, 0);
  aguaLago.receiveShadow = true;
  grupoExcursion.add(aguaLago);

  // Espuma suave en ambas orillas del lago
  const matEspuma = new THREE.MeshBasicMaterial({
    color: 0xe0f7ff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  for (const ez of [-3.02, 3.02]) {
    const espuma = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.28), matEspuma);
    espuma.rotation.x = -Math.PI / 2;
    espuma.position.set(0, -0.31, ez);
    grupoExcursion.add(espuma);
  }

  // --- 3. Valla rústica de sendero de montaña en el perímetro ---
  const matRocaBorde = new THREE.MeshStandardMaterial({ color: 0x5c6b5e, roughness: 0.9, flatShading: true });
  const matMaderaBorde = new THREE.MeshStandardMaterial({ color: 0x6f4323, roughness: 0.84 });

  const crearBordeMontana = (w, d, x, z) => {
    const tramo = new THREE.Group();
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), matRocaBorde);
    zocalo.position.y = 0.14;
    zocalo.castShadow = true;
    zocalo.receiveShadow = true;

    const esHorizontal = w >= d;
    const largo = esHorizontal ? w : d;

    const barraSup = new THREE.Mesh(
      new THREE.BoxGeometry(esHorizontal ? w : 0.12, 0.1, esHorizontal ? 0.12 : d),
      matMaderaBorde
    );
    barraSup.position.y = 0.88;
    barraSup.castShadow = true;

    const barraMed = new THREE.Mesh(
      new THREE.BoxGeometry(esHorizontal ? w : 0.09, 0.08, esHorizontal ? 0.09 : d),
      matMaderaBorde
    );
    barraMed.position.y = 0.52;

    tramo.add(zocalo, barraSup, barraMed);

    const numPostes = Math.max(2, Math.floor(largo / 2.2) + 1);
    const posteGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.96, 7);
    for (let i = 0; i < numPostes; i++) {
      const t = numPostes === 1 ? 0 : -largo / 2 + (largo * i) / (numPostes - 1);
      const poste = new THREE.Mesh(posteGeo, matMaderaBorde);
      poste.position.set(esHorizontal ? t : 0, 0.48, esHorizontal ? 0 : t);
      poste.castShadow = true;
      tramo.add(poste);
    }

    tramo.position.set(x, 0, z);
    grupoExcursion.add(tramo);
    colisionadoresExcursion.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2,
    });
  };

  const anchoPuerta = CONFIG.escenario.puerta.ancho + 1.2;
  const tramoNorte = (anchoCampo - anchoPuerta) / 2;
  crearBordeMontana(tramoNorte, 0.35, -mitadAncho + tramoNorte / 2, -mitadLargo - 0.45);
  crearBordeMontana(tramoNorte, 0.35, mitadAncho - tramoNorte / 2, -mitadLargo - 0.45);
  crearBordeMontana(anchoCampo, 0.35, 0, mitadLargo + 0.45);
  crearBordeMontana(0.35, largoCampo, -mitadAncho - 0.45, 0);
  crearBordeMontana(0.35, largoCampo, mitadAncho + 0.45, 0);

  // --- 4. Grandes montañas con cimas nevadas, rocas y formaciones de fondo ---
  const matNieve = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.72, flatShading: true });
  const matGranito = new THREE.MeshStandardMaterial({ color: 0x5f6b76, roughness: 0.9, flatShading: true });
  const matGranitoOsc = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.92, flatShading: true });
  const tonosVerde = [0x14532d, 0x1b6b33, 0x247d38, 0x2f9142, 0x3f9f49];

  const crearMontaña = (x, z, radio, altura, colorHex, lados = 7, rotY = 0.2, conNieve = false) => {
    const grupoM = new THREE.Group();
    const matM = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.89,
      flatShading: true,
    });
    const cono = new THREE.Mesh(new THREE.ConeGeometry(radio, altura, lados), matM);
    cono.position.y = altura / 2 - 0.1;
    cono.rotation.y = rotY;
    cono.castShadow = true;
    cono.receiveShadow = true;
    grupoM.add(cono);

    if (conNieve) {
      const cimaNieve = new THREE.Mesh(
        new THREE.ConeGeometry(radio * 0.34, altura * 0.34, lados),
        matNieve
      );
      cimaNieve.position.y = altura * 0.84 - 0.1;
      cimaNieve.rotation.y = rotY;
      grupoM.add(cimaNieve);
    } else {
      const cimaVerde = new THREE.Mesh(
        new THREE.ConeGeometry(radio * 0.38, altura * 0.32, lados),
        matMusgo
      );
      cimaVerde.position.y = altura * 0.83 - 0.1;
      cimaVerde.rotation.y = rotY;
      grupoM.add(cimaVerde);
    }

    grupoM.position.set(x, 0, z);
    grupoDecoradoExcursion.add(grupoM);
  };

  // Primera línea de acantilados verdes y rocosos tras la puerta norte
  crearMontaña(-18.5, -17.4, 4.6, 8.2, tonosVerde[3], 7, 0.35, false);
  crearMontaña(-11.8, -17.4, 4.8, 9.4, 0x566573, 8, 0.7, true);
  crearMontaña(-5.2, -17.2, 4.2, 7.6, tonosVerde[2], 7, 0.15, false);
  crearMontaña(0.2, -18.2, 4.9, 10.2, 0x5f6b76, 8, 0.5, true);
  crearMontaña(5.8, -17.2, 4.2, 7.8, tonosVerde[3], 7, 0.9, false);
  crearMontaña(12.0, -17.4, 4.7, 9.2, 0x52606d, 7, 0.25, true);
  crearMontaña(18.5, -17.2, 4.5, 8.0, tonosVerde[4], 8, 0.6, false);

  // Cordillera alta nevada (fondo norte)
  crearMontaña(-22.5, -24.0, 7.6, 15.6, 0x475569, 8, 0.2, true);
  crearMontaña(-14.2, -24.6, 7.9, 17.8, 0x52606d, 7, 0.65, true);
  crearMontaña(-5.8, -25.0, 8.2, 19.2, 0x475569, 8, 0.1, true);
  crearMontaña(2.8, -25.2, 8.4, 20.0, 0x52606d, 7, 0.45, true);
  crearMontaña(11.4, -24.5, 7.8, 17.5, 0x475569, 8, 0.8, true);
  crearMontaña(19.8, -23.5, 7.4, 14.8, 0x566573, 7, 0.3, true);

  // Picos lejanos coronados de nieve
  crearMontaña(-18.0, -32.5, 11.2, 23.5, 0x475569, 8, 0.4, true);
  crearMontaña(-3.5, -33.5, 12.2, 25.5, 0x52606d, 8, 0.75, true);
  crearMontaña(11.2, -32.5, 11.4, 22.8, 0x475569, 7, 0.2, true);

  // Cordillera oeste (visible a la izquierda de la cámara)
  crearMontaña(-23.2, -12.0, 4.4, 8.5, tonosVerde[2], 7, 0.5, false);
  crearMontaña(-23.0, -5.8, 4.5, 9.6, 0x566573, 8, 0.15, true);
  crearMontaña(-23.2, 0.5, 4.4, 8.2, tonosVerde[3], 7, 0.75, false);
  crearMontaña(-23.0, 6.4, 4.5, 9.0, 0x52606d, 8, 0.35, true);
  crearMontaña(-22.8, 12.0, 4.2, 7.4, tonosVerde[4], 7, 0.6, false);

  crearMontaña(-29.5, -16.5, 7.8, 16.2, 0x475569, 8, 0.3, true);
  crearMontaña(-30.0, -8.5, 8.2, 18.0, 0x52606d, 7, 0.7, true);
  crearMontaña(-29.8, -0.5, 7.9, 17.0, 0x475569, 8, 0.2, true);
  crearMontaña(-29.5, 7.8, 7.5, 15.2, 0x52606d, 7, 0.55, true);

  // --- 5. Cascada animada cayendo desde el acantilado noroeste al lago ---
  const texturaCascada = crearTexturaCascada();
  const grupoCascada = new THREE.Group();
  grupoCascada.position.set(-14.2, 0, -14.8);

  const penascoIzq = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 0), matGranitoOsc);
  penascoIzq.position.set(-2.3, 2.2, 0);
  penascoIzq.scale.set(1.1, 1.8, 1.0);

  const penascoDer = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 0), matGranito);
  penascoDer.position.set(2.3, 1.9, 0.2);
  penascoDer.scale.set(1.05, 1.65, 1.0);

  const veloCascada = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 6.2),
    new THREE.MeshBasicMaterial({
      map: texturaCascada,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    })
  );
  veloCascada.position.set(0, 3.05, 0.8);

  // Arroyo que alimenta el lago desde la poza de la cascada
  const poza = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 18),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
  );
  poza.rotation.x = -Math.PI / 2;
  poza.position.set(0, 0.04, 2.2);

  const espumaPozas = [];
  for (let i = 0; i < 4; i++) {
    const nubeEspuma = new THREE.Mesh(
      new THREE.SphereGeometry(0.45 + i * 0.1, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.58 })
    );
    nubeEspuma.position.set(-0.9 + i * 0.6, 0.28, 1.35 + (i % 2) * 0.3);
    grupoCascada.add(nubeEspuma);
    espumaPozas.push(nubeEspuma);
  }

  grupoCascada.add(penascoIzq, penascoDer, veloCascada, poza);
  grupoDecoradoExcursion.add(grupoCascada);

  // --- 6. Pinos de alta montaña, rocas, arbustos y flores alpinas ---
  const matTroncoPino = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.9 });
  const matsPino = [
    new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.84 }),
    new THREE.MeshStandardMaterial({ color: 0x1b6e32, roughness: 0.84 }),
    new THREE.MeshStandardMaterial({ color: 0x267f39, roughness: 0.84 }),
    new THREE.MeshStandardMaterial({ color: 0x3c9c46, roughness: 0.84 }),
  ];

  const posPinos = [
    [-17.4, -14.0, 1.12, 0],
    [-9.6, -14.0, 1.18, 1],
    [-5.8, -14.2, 0.98, 3],
    [5.8, -14.2, 1.0, 2],
    [9.8, -14.0, 1.16, 0],
    [13.8, -14.2, 0.95, 3],
    [17.4, -13.9, 1.1, 1],
    [-19.8, -11.4, 1.05, 1],
    [-20.1, -7.8, 1.18, 0],
    [-19.8, -4.4, 0.96, 3],
    [-19.8, 4.4, 1.02, 0],
    [-20.0, 8.2, 1.14, 3],
    [-19.7, 11.8, 0.96, 1],
    [20.2, -11.2, 0.98, 2],
    [20.4, -6.5, 0.92, 1],
    [15.8, 13.6, 0.95, 2],
    [-15.8, 13.6, 1.0, 0],
  ];

  for (const [px, pz, esc, idxMat] of posPinos) {
    const pino = new THREE.Group();
    const matCopa = matsPino[idxMat % matsPino.length];

    const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.4, 8), matTroncoPino);
    tronco.position.y = 0.7;
    tronco.castShadow = true;

    const capa1 = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.85, 8), matCopa);
    capa1.position.y = 1.95;
    capa1.castShadow = true;

    const capa2 = new THREE.Mesh(new THREE.ConeGeometry(1.02, 1.55, 8), matCopa);
    capa2.position.y = 2.95;
    capa2.castShadow = true;

    const capa3 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.2, 8), matCopa);
    capa3.position.y = 3.8;
    capa3.castShadow = true;

    pino.add(tronco, capa1, capa2, capa3);
    pino.position.set(px, 0, pz);
    pino.scale.setScalar(esc);
    grupoDecoradoExcursion.add(pino);
  }

  // Rocas de diferentes tamaños en el borde natural de la ruta
  for (const [rx, rz, rs] of [
    [-12.2, -13.7, 0.85],
    [-4.2, -13.9, 0.65],
    [4.4, -13.9, 0.72],
    [12.6, -13.7, 0.78],
    [-19.6, -6.2, 0.74],
    [-19.5, 7.6, 0.76],
    [-14.2, 9.8, 0.68],
    [14.2, 9.6, 0.72],
  ]) {
    const roca = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), rx % 2 === 0 ? matGranito : matGranitoOsc);
    roca.position.set(rx, rs * 0.34, rz);
    roca.scale.set(1.32, 0.75, 1.0);
    roca.rotation.y = rx * 0.4;
    roca.castShadow = true;
    grupoDecoradoExcursion.add(roca);
  }

  // Arbustos alpinos y pequeñas flores en ambas orillas
  for (const [ax, az, esc, col, fl] of [
    [-11.8, 10.6, 1.05, 0x2f7d32, true],
    [-3.6, 9.8, 0.85, 0x3b8e3f, true],
    [4.0, 10.2, 0.92, 0x2e7d32, false],
    [12.2, 10.4, 1.0, 0x439945, true],
    [-13.4, -6.8, 0.95, 0x2e7d32, true],
    [12.8, -6.4, 1.05, 0x388e3c, true],
    [-4.4, -10.4, 0.85, 0x439945, false],
    [4.6, -10.4, 0.9, 0x2e7d32, true],
  ]) {
    grupoDecoradoExcursion.add(construirArbustoAlpina(ax, az, esc, col, fl));
  }

  // --- 7. Señalización de rutas de senderismo ---
  grupoExcursion.add(
    construirCartelSendero(3.35, 6.2, 0.45, 'PUENTE ↑', 'LAGO ALPINO', matMaderaBorde)
  );
  grupoExcursion.add(
    construirCartelSendero(-3.2, -4.6, 0.38, 'PUERTA ↑', 'CUMBRE', matMaderaBorde)
  );
  grupoExcursion.add(
    construirCartelSendero(-12.2, 3.85, 0.55, '← ROCAS', 'RUTA OESTE', matMaderaBorde)
  );

  // Nubes de alta montaña
  grupoDecoradoExcursion.add(construirNube(-10, 14.5, -22, 1.15));
  grupoDecoradoExcursion.add(construirNube(8, 15.2, -23, 1.25));
  grupoDecoradoExcursion.add(construirNube(-24, 13.8, -4, 1.1));

  // --- 8. Puente tibetano y salientes naturales (sustituyen a las plataformas flotantes) ---
  const puenteTibetano = construirPuenteTibetano();
  grupoPlataformasExcursion.add(puenteTibetano.grupo);

  const matTierraTerraza = new THREE.MeshStandardMaterial({ color: 0x9b7549, roughness: 0.9 });
  const matBordeHierba = new THREE.MeshStandardMaterial({ color: 0x3f8f3e, roughness: 0.86, flatShading: true });

  for (const def of CONFIG.niveles.excursion.plataformas) {
    if (def.tipo !== 'puente') {
      const saliente = new THREE.Group();
      saliente.position.set(def.x, 0, def.z);

      const enLago = Math.abs(def.z) < 3.4;
      const baseY = enLago ? -1.0 : 0;
      const altoTotal = def.altura - baseY;

      // Base rocosa asentada firmemente en el suelo o en el lecho del lago (nada flota)
      const rocaBase = new THREE.Mesh(
        new THREE.BoxGeometry(def.ancho - 0.18, Math.max(0.18, altoTotal - 0.12), def.prof - 0.18),
        def.tipo === 'piedra' ? matGranitoOsc : matGranito
      );
      rocaBase.position.y = baseY + Math.max(0.18, altoTotal - 0.12) / 2;
      rocaBase.castShadow = true;
      rocaBase.receiveShadow = true;
      saliente.add(rocaBase);

      // Cubierta natural según tipo (hierba/tierra en sendero, piedra plana en pasos, musgo en islas)
      const matTop =
        def.tipo === 'sendero'
          ? matTierraTerraza
          : def.tipo === 'piedra'
            ? matGranito
            : matBordeHierba;
      const cubierta = new THREE.Mesh(
        new THREE.BoxGeometry(def.ancho, 0.14, def.prof),
        matTop
      );
      cubierta.position.y = def.altura - 0.07;
      cubierta.castShadow = true;
      cubierta.receiveShadow = true;
      saliente.add(cubierta);

      // Pequeñas rocas decorativas en las esquinas para romper la forma rectangular
      for (const [cx, cz] of [
        [-def.ancho * 0.44, -def.prof * 0.36],
        [def.ancho * 0.44, def.prof * 0.34],
      ]) {
        const cantillo = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), matGranitoOsc);
        cantillo.position.set(cx, def.altura - 0.12, cz);
        cantillo.scale.set(1.2, 0.65, 1.0);
        saliente.add(cantillo);
      }

      grupoPlataformasExcursion.add(saliente);
    }

    plataformasExcursion.push({
      minX: def.x - def.ancho / 2,
      maxX: def.x + def.ancho / 2,
      minZ: def.z - def.prof / 2,
      maxZ: def.z + def.prof / 2,
      altura: def.altura,
    });
  }

  let tiempo = 0;

  function actualizar(dt) {
    tiempo += dt;

    // Balanceo ligero y continuo del puente tibetano suspendido
    puenteTibetano.balanceoGrupo.rotation.z = Math.sin(tiempo * 1.45) * 0.032;
    puenteTibetano.balanceoGrupo.position.y = Math.sin(tiempo * 2.15) * 0.022;

    // Movimiento suave del agua del lago y de la cascada
    texturaAgua.offset.x = (tiempo * 0.038) % 1;
    texturaAgua.offset.y = Math.sin(tiempo * 0.4) * 0.03;
    texturaCascada.offset.y = (tiempo * 0.85) % 1;

    for (let i = 0; i < espumaPozas.length; i++) {
      const e = espumaPozas[i];
      const s = 0.82 + Math.sin(tiempo * 3.8 + i * 1.3) * 0.22;
      e.scale.set(s, s * 0.72, s);
    }
  }

  return {
    actualizar,
  };
}
