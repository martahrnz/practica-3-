import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';

export function detectarSoftwareWebGL() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export function crearTexturaSombraContacto() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.2)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crearTexturaCesped(maxAnisotropia) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1365;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Franjas alternas de césped segado
  const franjas = 12;
  const anchoFranja = w / franjas;
  for (let i = 0; i < franjas; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#2f8c44' : '#277a3a';
    ctx.fillRect(i * anchoFranja, 0, anchoFranja + 1, h);
  }

  // Sutil textura orgánica de hierba
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(x, y, 3, 3);
  }

  // Líneas reglamentarias blancas
  const margenX = 110;
  const margenY = 90;
  const campoW = w - margenX * 2;
  const campoH = h - margenY * 2;
  const cx = w / 2;
  const cy = h / 2;

  ctx.strokeStyle = 'rgba(248, 250, 252, 0.92)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Perímetro y línea de medio campo
  ctx.strokeRect(margenX, margenY, campoW, campoH);
  ctx.beginPath();
  ctx.moveTo(cx, margenY);
  ctx.lineTo(cx, margenY + campoH);
  ctx.stroke();

  // Círculo central y punto de saque
  ctx.beginPath();
  ctx.arc(cx, cy, 175, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();

  // Áreas grandes y pequeñas (izquierda y derecha)
  const areaGrandeW = 285;
  const areaGrandeH = 680;
  const areaPeqW = 105;
  const areaPeqH = 340;

  ctx.strokeRect(margenX, cy - areaGrandeH / 2, areaGrandeW, areaGrandeH);
  ctx.strokeRect(margenX, cy - areaPeqH / 2, areaPeqW, areaPeqH);
  ctx.strokeRect(w - margenX - areaGrandeW, cy - areaGrandeH / 2, areaGrandeW, areaGrandeH);
  ctx.strokeRect(w - margenX - areaPeqW, cy - areaPeqH / 2, areaPeqW, areaPeqH);

  // Semicírculos de penalti
  ctx.beginPath();
  ctx.arc(margenX + 205, cy, 140, -0.64, 0.64);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w - margenX - 205, cy, 140, Math.PI - 0.64, Math.PI + 0.64);
  ctx.stroke();

  // Arcos de córner
  const rCorner = 36;
  ctx.beginPath();
  ctx.arc(margenX, margenY, rCorner, 0, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - margenX, margenY, rCorner, Math.PI / 2, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - margenX, margenY + campoH, rCorner, Math.PI, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(margenX, margenY + campoH, rCorner, Math.PI * 1.5, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropia;
  return tex;
}

function crearTexturaRed() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.88)';
  ctx.lineWidth = 4;
  const paso = 24;
  for (let i = 0; i <= 256; i += paso) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function crearTexturaBalon() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#0f172a';
  const parches = [
    [64, 64],
    [192, 64],
    [320, 64],
    [448, 64],
    [128, 192],
    [256, 192],
    [384, 192],
    [0, 192],
    [512, 192],
  ];
  for (const [cx, cy] of parches) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const ang = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const px = cx + Math.cos(ang) * 28;
      const py = cy + Math.sin(ang) * 28;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function construirPorteria(ladoX, texturaRed, colisionadores) {
  const { anchoBoca, profundidad, altura, radioPoste } = CONFIG.escenario.porterias;
  const grupo = new THREE.Group();
  const signo = Math.sign(ladoX); // -1 oeste, +1 este

  const matPoste = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.35,
    metalness: 0.45,
  });
  const matBase = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.5,
    metalness: 0.6,
  });
  const matRed = new THREE.MeshStandardMaterial({
    map: texturaRed,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    roughness: 0.8,
    depthWrite: false,
  });

  const mediaBoca = anchoBoca / 2;
  const posteGeo = new THREE.CylinderGeometry(radioPoste, radioPoste, altura, 14);
  const posteNorte = new THREE.Mesh(posteGeo, matPoste);
  posteNorte.position.set(0, altura / 2, -mediaBoca);
  posteNorte.castShadow = true;

  const posteSur = new THREE.Mesh(posteGeo, matPoste);
  posteSur.position.set(0, altura / 2, mediaBoca);
  posteSur.castShadow = true;

  const largueroGeo = new THREE.CylinderGeometry(radioPoste, radioPoste, anchoBoca + radioPoste * 2, 14);
  largueroGeo.rotateX(Math.PI / 2);
  const larguero = new THREE.Mesh(largueroGeo, matPoste);
  larguero.position.set(0, altura, 0);
  larguero.castShadow = true;

  // Soportes traseros
  const barraLateralGeo = new THREE.CylinderGeometry(0.08, 0.08, profundidad, 10);
  barraLateralGeo.rotateZ(Math.PI / 2);
  const baseNorte = new THREE.Mesh(barraLateralGeo, matBase);
  baseNorte.position.set((signo * profundidad) / 2, 0.08, -mediaBoca);
  const baseSur = new THREE.Mesh(barraLateralGeo, matBase);
  baseSur.position.set((signo * profundidad) / 2, 0.08, mediaBoca);

  const fondoGeo = new THREE.CylinderGeometry(0.08, 0.08, anchoBoca, 10);
  fondoGeo.rotateX(Math.PI / 2);
  const baseFondo = new THREE.Mesh(fondoGeo, matBase);
  baseFondo.position.set(signo * profundidad, 0.08, 0);

  const posteTraseroN = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, altura, 10), matBase);
  posteTraseroN.position.set(signo * profundidad, altura / 2, -mediaBoca);
  const posteTraseroS = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, altura, 10), matBase);
  posteTraseroS.position.set(signo * profundidad, altura / 2, mediaBoca);
  const largueroTrasero = new THREE.Mesh(fondoGeo, matBase);
  largueroTrasero.position.set(signo * profundidad, altura, 0);

  // Redes (trasera, laterales y techo)
  const redTrasera = new THREE.Mesh(new THREE.PlaneGeometry(anchoBoca, altura), matRed);
  redTrasera.position.set(signo * profundidad, altura / 2, 0);
  redTrasera.rotation.y = Math.PI / 2;

  const redTecho = new THREE.Mesh(new THREE.PlaneGeometry(profundidad, anchoBoca), matRed);
  redTecho.position.set((signo * profundidad) / 2, altura, 0);
  redTecho.rotation.x = Math.PI / 2;

  const redNorte = new THREE.Mesh(new THREE.PlaneGeometry(profundidad, altura), matRed);
  redNorte.position.set((signo * profundidad) / 2, altura / 2, -mediaBoca);

  const redSur = new THREE.Mesh(new THREE.PlaneGeometry(profundidad, altura), matRed);
  redSur.position.set((signo * profundidad) / 2, altura / 2, mediaBoca);

  grupo.add(
    posteNorte,
    posteSur,
    larguero,
    baseNorte,
    baseSur,
    baseFondo,
    posteTraseroN,
    posteTraseroS,
    largueroTrasero,
    redTrasera,
    redTecho,
    redNorte,
    redSur
  );
  grupo.position.set(ladoX, 0, 0);

  // Colisionador AABB sólido completo: el personaje no atraviesa la portería
  const minX = Math.min(ladoX - 0.2, ladoX + signo * profundidad);
  const maxX = Math.max(ladoX + 0.2, ladoX + signo * profundidad);
  colisionadores.push({
    minX,
    maxX,
    minZ: -mediaBoca - 0.2,
    maxZ: mediaBoca + 0.2,
  });

  return grupo;
}

function construirPuerta() {
  const { x, z, ancho, altura } = CONFIG.escenario.puerta;
  const grupo = new THREE.Group();
  grupo.position.set(x, 0, z);

  const matPilar = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.65,
  });
  const matDintel = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.4,
    metalness: 0.7,
  });
  const matLuzEstado = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });
  const matHoja = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.5,
    metalness: 0.55,
  });
  const matPanelHoja = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.4,
  });

  const pilarGeo = new THREE.BoxGeometry(0.55, altura, 0.65);
  const pilarIzq = new THREE.Mesh(pilarGeo, matPilar);
  pilarIzq.position.set(-ancho / 2 - 0.25, altura / 2, 0);
  pilarIzq.castShadow = true;

  const pilarDer = new THREE.Mesh(pilarGeo, matPilar);
  pilarDer.position.set(ancho / 2 + 0.25, altura / 2, 0);
  pilarDer.castShadow = true;

  const dintel = new THREE.Mesh(new THREE.BoxGeometry(ancho + 1.2, 0.55, 0.8), matDintel);
  dintel.position.set(0, altura + 0.22, 0);
  dintel.castShadow = true;

  const barraLuz = new THREE.Mesh(new THREE.BoxGeometry(ancho * 0.84, 0.22, 0.88), matLuzEstado);
  barraLuz.position.set(0, altura + 0.22, 0);

  // Hojas batientes con pivote en cada pilar
  const pivoteIzq = new THREE.Group();
  pivoteIzq.position.set(-ancho / 2, 0, 0);
  const hojaIzq = new THREE.Mesh(new THREE.BoxGeometry(ancho / 2 - 0.05, altura - 0.2, 0.18), matHoja);
  hojaIzq.position.set((ancho / 2 - 0.05) / 2, (altura - 0.2) / 2, 0);
  hojaIzq.castShadow = true;
  const detalleIzq = new THREE.Mesh(new THREE.BoxGeometry(ancho / 2 - 0.45, 0.45, 0.24), matPanelHoja);
  detalleIzq.position.set((ancho / 2 - 0.05) / 2, altura * 0.52, 0);
  pivoteIzq.add(hojaIzq, detalleIzq);

  const pivoteDer = new THREE.Group();
  pivoteDer.position.set(ancho / 2, 0, 0);
  const hojaDer = new THREE.Mesh(new THREE.BoxGeometry(ancho / 2 - 0.05, altura - 0.2, 0.18), matHoja);
  hojaDer.position.set(-(ancho / 2 - 0.05) / 2, (altura - 0.2) / 2, 0);
  hojaDer.castShadow = true;
  const detalleDer = new THREE.Mesh(new THREE.BoxGeometry(ancho / 2 - 0.45, 0.45, 0.24), matPanelHoja);
  detalleDer.position.set(-(ancho / 2 - 0.05) / 2, altura * 0.52, 0);
  pivoteDer.add(hojaDer, detalleDer);

  // Alfombrilla de meta frente a la puerta
  const zonaMeta = new THREE.Mesh(
    new THREE.PlaneGeometry(ancho, 1.5),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.85,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  zonaMeta.rotation.x = -Math.PI / 2;
  zonaMeta.position.set(0, 0.025, 1.0);
  zonaMeta.receiveShadow = true;

  grupo.add(pilarIzq, pilarDer, dintel, barraLuz, pivoteIzq, pivoteDer, zonaMeta);

  return {
    grupo,
    pivoteIzq,
    pivoteDer,
    matLuzEstado,
    matPanelHoja,
    abierta: false,
    aperturaProgreso: 0,
  };
}

function construirTorreFoco(x, z) {
  const grupo = new THREE.Group();
  grupo.position.set(x, 0, z);

  const matPoste = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.75 });
  const matCabezal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.6 });
  const matFoco = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    emissive: 0xfef08a,
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });

  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 9.5, 10), matPoste);
  poste.position.y = 4.75;
  poste.castShadow = true;

  const cabezal = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 0.6), matCabezal);
  cabezal.position.y = 9.6;
  cabezal.lookAt(0, 0, 0);

  const panelLuz = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), matFoco);
  panelLuz.position.set(0, 0, 0.31);
  cabezal.add(panelLuz);

  grupo.add(poste, cabezal);
  return grupo;
}

function construirEntornoEstadio(scene, colisionadores) {
  const { anchoCampo, largoCampo, mitadAncho, mitadLargo } = CONFIG.escenario;

  // Pista exterior de atletismo / arcilla rodeando el césped
  const pista = new THREE.Mesh(
    new THREE.PlaneGeometry(anchoCampo + 22, largoCampo + 22),
    new THREE.MeshStandardMaterial({ color: 0x9a4c32, roughness: 0.9, metalness: 0.0 })
  );
  pista.rotation.x = -Math.PI / 2;
  pista.position.y = -0.025;
  pista.receiveShadow = true;
  scene.add(pista);

  // Terreno verde exterior continuo hacia el horizonte
  const exterior = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x2c6139, roughness: 0.95 })
  );
  exterior.rotation.x = -Math.PI / 2;
  exterior.position.y = -0.05;
  scene.add(exterior);

  // Vallas deportivas bajas alrededor del campo (dejando hueco en la puerta norte)
  const matValla = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.55, metalness: 0.2 });
  const matBordeValla = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });

  const crearTramoValla = (w, h, d, x, z) => {
    const valla = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matValla);
    cuerpo.position.y = h / 2;
    cuerpo.castShadow = true;
    cuerpo.receiveShadow = true;
    const tira = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.14, d + 0.03), matBordeValla);
    tira.position.y = h - 0.14;
    valla.add(cuerpo, tira);
    valla.position.set(x, 0, z);
    scene.add(valla);
    colisionadores.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2,
    });
  };

  const anchoPuerta = CONFIG.escenario.puerta.ancho + 1.2;
  const tramoNorte = (anchoCampo - anchoPuerta) / 2;
  crearTramoValla(tramoNorte, 0.85, 0.35, -mitadAncho + tramoNorte / 2, -mitadLargo - 0.45);
  crearTramoValla(tramoNorte, 0.85, 0.35, mitadAncho - tramoNorte / 2, -mitadLargo - 0.45);
  crearTramoValla(anchoCampo, 0.85, 0.35, 0, mitadLargo + 0.45);

  // Vallas laterales oeste y este dejando hueco para porterías
  const boca = CONFIG.escenario.porterias.anchoBoca;
  const tramoLateral = (largoCampo - boca) / 2;
  crearTramoValla(0.35, 0.85, tramoLateral, -mitadAncho - 0.45, -mitadLargo + tramoLateral / 2);
  crearTramoValla(0.35, 0.85, tramoLateral, -mitadAncho - 0.45, mitadLargo - tramoLateral / 2);
  crearTramoValla(0.35, 0.85, tramoLateral, mitadAncho + 0.45, -mitadLargo + tramoLateral / 2);
  crearTramoValla(0.35, 0.85, tramoLateral, mitadAncho + 0.45, mitadLargo - tramoLateral / 2);

  // Torres de focos en las 4 esquinas
  const esquinas = [
    [-mitadAncho - 4.5, -mitadLargo - 4.5],
    [mitadAncho + 4.5, -mitadLargo - 4.5],
    [-mitadAncho - 4.5, mitadLargo + 4.5],
    [mitadAncho + 4.5, mitadLargo + 4.5],
  ];
  for (const [ex, ez] of esquinas) {
    scene.add(construirTorreFoco(ex, ez));
  }

  // Árboles estilizados instanciados alrededor del estadio
  const posicionesArboles = [];
  for (let i = -28; i <= 28; i += 7) {
    posicionesArboles.push([i, -mitadLargo - 13], [i, mitadLargo + 13]);
  }
  for (let j = -18; j <= 18; j += 7) {
    posicionesArboles.push([-mitadAncho - 13, j], [mitadAncho + 13, j]);
  }
  const troncos = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.28, 0.38, 2.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.9 }),
    posicionesArboles.length
  );
  const copas = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(1.65, 1),
    new THREE.MeshStandardMaterial({ color: 0x2f7d44, roughness: 0.82 }),
    posicionesArboles.length
  );
  const dummy = new THREE.Object3D();
  const colorCopa = new THREE.Color();

  posicionesArboles.forEach(([ax, az], idx) => {
    const escala = 0.88 + ((idx * 17) % 10) * 0.028;
    dummy.position.set(ax, 1.1 * escala, az);
    dummy.scale.setScalar(escala);
    dummy.rotation.y = idx * 0.7;
    dummy.updateMatrix();
    troncos.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(ax, 2.85 * escala, az);
    dummy.updateMatrix();
    copas.setMatrixAt(idx, dummy.matrix);

    colorCopa.setHSL(0.36 + ((idx % 5) - 2) * 0.015, 0.48, 0.34 + (idx % 3) * 0.03);
    copas.setColorAt(idx, colorCopa);
  });
  troncos.computeBoundingSphere();
  copas.computeBoundingSphere();
  scene.add(troncos, copas);
}

export function crearEscena(contenedor) {
  const isSoftwareGl = detectarSoftwareWebGL();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(contenedor.clientWidth, contenedor.clientHeight);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedor.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const colorCielo = 0xcfe8f7;
  scene.background = new THREE.Color(colorCielo);
  scene.fog = new THREE.Fog(colorCielo, 46, 95);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  // Cámara ortográfica isométrica
  const aspecto = Math.max(1, contenedor.clientWidth) / Math.max(1, contenedor.clientHeight);
  const { frustumSize, offsetX, offsetY, offsetZ } = CONFIG.camara;
  const camera = new THREE.OrthographicCamera(
    (-frustumSize * aspecto) / 2,
    (frustumSize * aspecto) / 2,
    frustumSize / 2,
    -frustumSize / 2,
    0.1,
    140
  );
  camera.position.set(offsetX, offsetY, offsetZ);
  camera.lookAt(0, 0, 0);

  // Iluminación de 3 puntos cálida/fría para exterior deportivo
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x2f5e36, 0.72);
  scene.add(hemi);

  const luzSol = new THREE.DirectionalLight(0xfff4d6, 1.55);
  luzSol.position.set(18, 28, 14);
  luzSol.castShadow = !isSoftwareGl;
  luzSol.shadow.mapSize.set(1024, 1024);
  luzSol.shadow.camera.near = 2;
  luzSol.shadow.camera.far = 75;
  luzSol.shadow.camera.left = -25;
  luzSol.shadow.camera.right = 25;
  luzSol.shadow.camera.top = 20;
  luzSol.shadow.camera.bottom = -20;
  luzSol.shadow.bias = -0.0005;
  luzSol.shadow.normalBias = 0.02;
  scene.add(luzSol);

  const luzContra = new THREE.DirectionalLight(0xbfdbfe, 0.45);
  luzContra.position.set(-16, 12, -18);
  scene.add(luzContra);

  // Césped del campo de fútbol
  const maxAnisotropia = renderer.capabilities.getMaxAnisotropy();
  const texturaCesped = crearTexturaCesped(maxAnisotropia);
  const campo = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.escenario.anchoCampo + 3.2, CONFIG.escenario.largoCampo + 2.4),
    new THREE.MeshStandardMaterial({
      map: texturaCesped,
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  campo.rotation.x = -Math.PI / 2;
  campo.position.y = 0;
  campo.receiveShadow = true;
  scene.add(campo);

  const colisionadores = [];
  const texturaRed = crearTexturaRed();
  scene.add(construirPorteria(-CONFIG.escenario.mitadAncho, texturaRed, colisionadores));
  scene.add(construirPorteria(CONFIG.escenario.mitadAncho, texturaRed, colisionadores));

  const puerta = construirPuerta();
  scene.add(puerta.grupo);

  construirEntornoEstadio(scene, colisionadores);

  // Pelotas sobre el césped
  const texturaBalon = crearTexturaBalon();
  const texturaSombra = crearTexturaSombraContacto();
  const matBalon = new THREE.MeshStandardMaterial({
    map: texturaBalon,
    roughness: 0.42,
    metalness: 0.06,
  });
  const pelotas = [];
  const radioBalon = 0.38;

  for (const pos of CONFIG.escenario.pelotas) {
    const grupoBalon = new THREE.Group();
    grupoBalon.position.set(pos.x, 0, pos.z);

    const esfera = new THREE.Mesh(new THREE.SphereGeometry(radioBalon, 20, 16), matBalon);
    esfera.position.y = radioBalon;
    esfera.castShadow = true;

    const sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(radioBalon * 2.2, radioBalon * 2.2),
      new THREE.MeshBasicMaterial({ map: texturaSombra, transparent: true, depthWrite: false, opacity: 0.75 })
    );
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.02;

    grupoBalon.add(esfera, sombra);
    scene.add(grupoBalon);
    pelotas.push({ grupo: grupoBalon, esfera, radio: radioBalon });
  }

  function actualizarTamano() {
    const ancho = Math.max(1, contenedor.clientWidth);
    const alto = Math.max(1, contenedor.clientHeight);
    const asp = ancho / alto;
    camera.left = (-frustumSize * asp) / 2;
    camera.right = (frustumSize * asp) / 2;
    camera.top = frustumSize / 2;
    camera.bottom = -frustumSize / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(ancho, alto);
  }

  function actualizarPuerta(abierta, dt) {
    puerta.abierta = abierta;
    const objetivo = abierta ? 1 : 0;
    puerta.aperturaProgreso = THREE.MathUtils.damp(puerta.aperturaProgreso, objetivo, 6, dt);
    const angulo = puerta.aperturaProgreso * (Math.PI * 0.46);
    puerta.pivoteIzq.rotation.y = angulo;
    puerta.pivoteDer.rotation.y = -angulo;

    if (abierta) {
      puerta.matLuzEstado.color.setHex(0x22c55e);
      puerta.matLuzEstado.emissive.setHex(0x16a34a);
      puerta.matPanelHoja.color.setHex(0x22c55e);
      puerta.matPanelHoja.emissive.setHex(0x15803d);
    } else {
      puerta.matLuzEstado.color.setHex(0xef4444);
      puerta.matLuzEstado.emissive.setHex(0xdc2626);
      puerta.matPanelHoja.color.setHex(0xf59e0b);
      puerta.matPanelHoja.emissive.setHex(0xb45309);
    }
  }

  function resolverColisionesEstaticas(posicion, radio) {
    // Límites interiores del campo (permitiendo acercarse a la puerta norte)
    const maxX = CONFIG.escenario.mitadAncho + 0.15;
    const minX = -CONFIG.escenario.mitadAncho - 0.15;
    const maxZ = CONFIG.escenario.mitadLargo + 0.1;
    const minZ = -CONFIG.escenario.mitadLargo - 0.35;

    posicion.x = THREE.MathUtils.clamp(posicion.x, minX + radio, maxX - radio);
    posicion.z = THREE.MathUtils.clamp(posicion.z, minZ + radio, maxZ - radio);

    // Colisión AABB contra porterías y vallas
    for (const caja of colisionadores) {
      const cx = THREE.MathUtils.clamp(posicion.x, caja.minX, caja.maxX);
      const cz = THREE.MathUtils.clamp(posicion.z, caja.minZ, caja.maxZ);
      const dx = posicion.x - cx;
      const dz = posicion.z - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq < radio * radio) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const empuje = radio - dist;
          posicion.x += (dx / dist) * empuje;
          posicion.z += (dz / dist) * empuje;
        } else {
          posicion.z += radio;
        }
      }
    }

    // Colisión contra pilares y hojas de la puerta si está cerrada
    const pCfg = CONFIG.escenario.puerta;
    if (!puerta.abierta) {
      const cx = THREE.MathUtils.clamp(posicion.x, pCfg.x - pCfg.ancho / 2, pCfg.x + pCfg.ancho / 2);
      const cz = THREE.MathUtils.clamp(posicion.z, pCfg.z - 0.35, pCfg.z + 0.35);
      const dx = posicion.x - cx;
      const dz = posicion.z - cz;
      const dSq = dx * dx + dz * dz;
      if (dSq < radio * radio) {
        const d = Math.sqrt(dSq) || 0.001;
        const emp = radio - d;
        posicion.x += (dx / d) * emp;
        posicion.z += (dz / d) * emp;
      }
    }

    // Colisión suave contra pelotas
    for (const b of pelotas) {
      const dx = posicion.x - b.grupo.position.x;
      const dz = posicion.z - b.grupo.position.z;
      const minDist = radio + b.radio;
      const dSq = dx * dx + dz * dz;
      if (dSq < minDist * minDist && dSq > 0.00001) {
        const d = Math.sqrt(dSq);
        const emp = minDist - d;
        posicion.x += (dx / d) * emp;
        posicion.z += (dz / d) * emp;
        b.esfera.rotation.z -= (dx / d) * 0.08;
        b.esfera.rotation.x += (dz / d) * 0.08;
      }
    }
  }

  return {
    renderer,
    scene,
    camera,
    isSoftwareGl,
    texturaSombra,
    puerta,
    actualizarTamano,
    actualizarPuerta,
    resolverColisionesEstaticas,
  };
}
