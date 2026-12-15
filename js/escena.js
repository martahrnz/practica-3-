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

  // Franjas alternas de césped soleado estilo dibujo animado
  const franjas = 16;
  const anchoFranja = w / franjas;
  for (let i = 0; i < franjas; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#84c422' : '#6ead18';
    ctx.fillRect(i * anchoFranja, 0, anchoFranja + 1, h);
  }

  // Sutil textura orgánica de hierba
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(35,85,0,0.04)';
    ctx.fillRect(x, y, 3, 3);
  }

  // Líneas reglamentarias blancas
  const margenX = 110;
  const margenY = 90;
  const campoW = w - margenX * 2;
  const campoH = h - margenY * 2;
  const cx = w / 2;
  const cy = h / 2;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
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

  ctx.fillStyle = '#ffffff';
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

function crearTexturaPosteRayado(repeticiones) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 64, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, repeticiones);
  return tex;
}

function crearTexturaMallaMetalica() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.88)';
  ctx.lineWidth = 4;
  const paso = 32;
  for (let i = -128; i <= 256; i += paso) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function crearTexturaPatioColegio(maxAnisotropia) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1365;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Pavimento claro de patio escolar con losetas suaves
  ctx.fillStyle = '#ddd2bc';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(148, 134, 110, 0.25)';
  ctx.lineWidth = 3;
  const paso = 96;
  for (let x = 0; x <= w; x += paso) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += paso) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Pista polideportiva pintada en el centro del patio (azul escolar y terracota)
  const margenX = 130;
  const margenY = 110;
  const campoW = w - margenX * 2;
  const campoH = h - margenY * 2;
  const cx = w / 2;
  const cy = h / 2;

  ctx.fillStyle = '#c86a44';
  ctx.fillRect(margenX - 24, margenY - 24, campoW + 48, campoH + 48);

  ctx.fillStyle = '#3b82c4';
  ctx.fillRect(margenX, margenY, campoW, campoH);

  // Líneas blancas de pista de baloncesto/patio
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.lineWidth = 10;
  ctx.strokeRect(margenX, margenY, campoW, campoH);

  ctx.beginPath();
  ctx.moveTo(cx, margenY);
  ctx.lineTo(cx, margenY + campoH);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.stroke();

  // Zonas de tiro de baloncesto (izquierda y derecha)
  ctx.fillStyle = '#e07a3f';
  ctx.fillRect(margenX, cy - 170, 270, 340);
  ctx.strokeRect(margenX, cy - 170, 270, 340);
  ctx.fillRect(w - margenX - 270, cy - 170, 270, 340);
  ctx.strokeRect(w - margenX - 270, cy - 170, 270, 340);

  ctx.beginPath();
  ctx.arc(margenX + 270, cy, 170, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - margenX - 270, cy, 170, Math.PI / 2, Math.PI * 1.5);
  ctx.stroke();

  // Rayuela de colores pintada en una zona del patio
  const rayX = cx - 220;
  const rayY = margenY + campoH - 120;
  const coloresRay = ['#facc15', '#38bdf8', '#fb7185', '#4ade80', '#a78bfa', '#fb923c'];
  const casillas = [
    [0, 0],
    [68, 0],
    [136, -34],
    [136, 34],
    [204, 0],
    [272, -34],
    [272, 34],
    [340, 0],
  ];
  casillas.forEach(([ox, oy], idx) => {
    ctx.fillStyle = coloresRay[idx % coloresRay.length];
    ctx.fillRect(rayX + ox, rayY + oy, 60, 60);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(rayX + ox, rayY + oy, 60, 60);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropia;
  return tex;
}

function crearTexturaBaloncesto() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.stroke();
  for (const x of [128, 384]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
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
    map: crearTexturaPosteRayado(3),
    roughness: 0.35,
    metalness: 0.15,
  });
  const matLarguero = new THREE.MeshStandardMaterial({
    map: crearTexturaPosteRayado(6),
    roughness: 0.35,
    metalness: 0.15,
  });
  const matBase = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.45,
    metalness: 0.35,
  });
  const matRed = new THREE.MeshStandardMaterial({
    map: texturaRed,
    transparent: true,
    opacity: 0.85,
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
  const larguero = new THREE.Mesh(largueroGeo, matLarguero);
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

function construirEdificioPastel(w, h, d, x, z, color) {
  const edificio = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.0 })
  );
  edificio.position.set(x, h / 2 - 0.1, z);
  return edificio;
}

function construirNube(x, y, z, escala) {
  const grupo = new THREE.Group();
  const matNube = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
  const partes = [
    [0, 0, 0, 1.5, 0.9, 1.0],
    [-1.2, -0.15, 0.1, 1.05, 0.72, 0.85],
    [1.25, -0.12, -0.1, 1.15, 0.78, 0.85],
  ];
  for (const [px, py, pz, sx, sy, sz] of partes) {
    const bola = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), matNube);
    bola.position.set(px, py, pz);
    bola.scale.set(sx, sy, sz);
    grupo.add(bola);
  }
  grupo.position.set(x, y, z);
  grupo.scale.setScalar(escala);
  return grupo;
}

function construirEntornoEstadio(scene, colisionadores) {
  const { anchoCampo, largoCampo, mitadAncho, mitadLargo } = CONFIG.escenario;

  // Explanada arena / crema rodeando el césped (referente parque urbano)
  const explanada = new THREE.Mesh(
    new THREE.PlaneGeometry(anchoCampo + 14, largoCampo + 14),
    new THREE.MeshStandardMaterial({ color: 0xe6dcc6, roughness: 0.92, metalness: 0.0 })
  );
  explanada.rotation.x = -Math.PI / 2;
  explanada.position.y = -0.025;
  explanada.receiveShadow = true;
  scene.add(explanada);

  // Prado verde soleado exterior continuo hacia el horizonte
  const exterior = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x77b531, roughness: 0.95 })
  );
  exterior.rotation.x = -Math.PI / 2;
  exterior.position.y = -0.05;
  scene.add(exterior);

  // Valla metálica de malla romboidal rodeando el campo (dejando hueco en la puerta norte y porterías)
  const texturaMalla = crearTexturaMallaMetalica();
  const matPosteMetal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.42, metalness: 0.45 });
  const matZocalo = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.75 });

  const crearTramoValla = (w, h, d, x, z, altoVisual = 1.45) => {
    const valla = new THREE.Group();
    const esHorizontal = w >= d;
    const largo = esHorizontal ? w : d;

    const zocalo = new THREE.Mesh(
      new THREE.BoxGeometry(esHorizontal ? w : 0.16, 0.16, esHorizontal ? 0.16 : d),
      matZocalo
    );
    zocalo.position.y = 0.08;
    zocalo.receiveShadow = true;

    const barraSup = new THREE.Mesh(
      new THREE.BoxGeometry(esHorizontal ? w : 0.08, 0.07, esHorizontal ? 0.08 : d),
      matPosteMetal
    );
    barraSup.position.y = altoVisual;

    const barraMed = new THREE.Mesh(
      new THREE.BoxGeometry(esHorizontal ? w : 0.06, 0.05, esHorizontal ? 0.06 : d),
      matPosteMetal
    );
    barraMed.position.y = altoVisual * 0.5;

    const tex = texturaMalla.clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(largo * 1.4)), Math.max(1, Math.round(altoVisual * 1.4)));
    const matMalla = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.12,
      side: THREE.DoubleSide,
      roughness: 0.5,
      metalness: 0.35,
    });
    const malla = new THREE.Mesh(new THREE.PlaneGeometry(largo, altoVisual - 0.14), matMalla);
    malla.position.y = (altoVisual + 0.14) / 2;
    if (!esHorizontal) malla.rotation.y = Math.PI / 2;

    valla.add(zocalo, barraSup, barraMed, malla);

    const numPostes = Math.max(2, Math.floor(largo / 3.4) + 1);
    const posteGeo = new THREE.CylinderGeometry(0.055, 0.055, altoVisual + 0.06, 8);
    for (let i = 0; i < numPostes; i++) {
      const t = numPostes === 1 ? 0 : -largo / 2 + (largo * i) / (numPostes - 1);
      const poste = new THREE.Mesh(posteGeo, matPosteMetal);
      poste.position.set(esHorizontal ? t : 0, (altoVisual + 0.06) / 2, esHorizontal ? 0 : t);
      poste.castShadow = true;
      valla.add(poste);
    }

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
  crearTramoValla(tramoNorte, 0.85, 0.35, -mitadAncho + tramoNorte / 2, -mitadLargo - 0.45, 1.65);
  crearTramoValla(tramoNorte, 0.85, 0.35, mitadAncho - tramoNorte / 2, -mitadLargo - 0.45, 1.65);
  crearTramoValla(anchoCampo, 0.85, 0.35, 0, mitadLargo + 0.45, 0.95);

  // Vallas laterales oeste y este dejando hueco para porterías
  const boca = CONFIG.escenario.porterias.anchoBoca;
  const tramoLateral = (largoCampo - boca) / 2;
  crearTramoValla(0.35, 0.85, tramoLateral, -mitadAncho - 0.45, -mitadLargo + tramoLateral / 2, 1.65);
  crearTramoValla(0.35, 0.85, tramoLateral, -mitadAncho - 0.45, mitadLargo - tramoLateral / 2, 1.65);
  crearTramoValla(0.35, 0.85, tramoLateral, mitadAncho + 0.45, -mitadLargo + tramoLateral / 2, 0.95);
  crearTramoValla(0.35, 0.85, tramoLateral, mitadAncho + 0.45, mitadLargo - tramoLateral / 2, 0.95);

  // Árboles frondosos estilo vector/dibujo animado rodeando la explanada
  const posicionesArboles = [];
  for (let i = -24; i <= 24; i += 6) {
    posicionesArboles.push([i, -mitadLargo - 8.2], [i, mitadLargo + 8.5]);
  }
  for (let j = -15; j <= 15; j += 6) {
    posicionesArboles.push([-mitadAncho - 8.2, j], [mitadAncho + 8.5, j]);
  }

  const troncos = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.24, 0.38, 2.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x9c6438, roughness: 0.9 }),
    posicionesArboles.length
  );
  troncos.castShadow = true;
  const ramas = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.11, 0.16, 1.35, 6),
    new THREE.MeshStandardMaterial({ color: 0x9c6438, roughness: 0.9 }),
    posicionesArboles.length * 2
  );
  ramas.castShadow = true;
  const copas = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1.55, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }),
    posicionesArboles.length * 3
  );
  copas.castShadow = true;
  const dummy = new THREE.Object3D();
  const colorCopa = new THREE.Color();
  const paletaCopas = [0x4da328, 0x6ec232, 0x9ad642];

  posicionesArboles.forEach(([ax, az], idx) => {
    const escala = 0.92 + ((idx * 17) % 9) * 0.032;
    dummy.position.set(ax, 1.25 * escala, az);
    dummy.scale.setScalar(escala);
    dummy.rotation.set(0, idx * 0.7, 0);
    dummy.updateMatrix();
    troncos.setMatrixAt(idx, dummy.matrix);

    // Dos ramas abiertas hacia la copa
    for (let r = 0; r < 2; r++) {
      const signo = r === 0 ? -1 : 1;
      dummy.position.set(ax + signo * 0.42 * escala, 2.25 * escala, az);
      dummy.rotation.set(0, idx * 0.7, -signo * 0.52);
      dummy.scale.setScalar(escala);
      dummy.updateMatrix();
      ramas.setMatrixAt(idx * 2 + r, dummy.matrix);
    }

    // Tres agrupaciones frondosas por árbol
    const offsets = [
      [0, 3.25, 0, 1.08],
      [-0.95, 2.85, 0.35, 0.85],
      [0.95, 2.9, -0.3, 0.88],
    ];
    offsets.forEach(([ox, oy, oz, sc], k) => {
      dummy.position.set(ax + ox * escala, oy * escala, az + oz * escala);
      dummy.rotation.set(0, idx + k, 0);
      dummy.scale.set(escala * sc * 1.08, escala * sc * 0.86, escala * sc);
      dummy.updateMatrix();
      const ci = idx * 3 + k;
      copas.setMatrixAt(ci, dummy.matrix);
      colorCopa.setHex(paletaCopas[(idx + k) % paletaCopas.length]);
      copas.setColorAt(ci, colorCopa);
    });
  });
  troncos.computeBoundingSphere();
  ramas.computeBoundingSphere();
  copas.computeBoundingSphere();
  scene.add(troncos, ramas, copas);

  // Siluetas suaves de edificios pastel y nubes en el horizonte (referente 1)
  const edificios = [
    [5.2, 13.5, 4.2, -16, -29.5, 0x8fd4be],
    [4.6, 10.5, 4.2, -11.5, -30.5, 0xa8dec7],
    [6.5, 7.8, 4.0, -4.5, -31.0, 0xc9e9cf],
    [5.0, 9.2, 4.2, 10.5, -30.5, 0xb6e3cc],
    [5.6, 12.0, 4.4, 15.8, -29.5, 0x99d9c4],
    [4.4, 11.2, 5.0, -29.5, -14.0, 0x96d7c3],
    [4.2, 8.6, 5.4, -30.5, -7.5, 0xbfe6ce],
    [4.5, 10.2, 5.0, -30.0, 6.5, 0xa3dcc6],
  ];
  for (const [w, h, d, ex, ez, col] of edificios) {
    scene.add(construirEdificioPastel(w, h, d, ex, ez, col));
  }

  scene.add(construirNube(-9, 13.5, -28, 1.25));
  scene.add(construirNube(12, 14.2, -29, 1.4));
  scene.add(construirNube(-28, 13.0, -6, 1.15));
}

function construirCanasta(ladoX, colisionadores) {
  const grupo = new THREE.Group();
  const signo = Math.sign(ladoX);

  const matPoste = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.45, metalness: 0.25 });
  const matTablero = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const matMarco = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
  const matAro = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.3 });
  const matRed = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.85,
    wireframe: true,
  });

  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.3, 12), matPoste);
  poste.position.set(signo * 0.65, 1.65, 0);
  poste.castShadow = true;

  const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.14), matPoste);
  brazo.position.set(signo * 0.25, 3.15, 0);

  const tablero = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 1.85), matTablero);
  tablero.position.set(-signo * 0.15, 3.25, 0);
  tablero.castShadow = true;

  const recuadro = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.72), matMarco);
  recuadro.position.set(-signo * 0.15, 3.1, 0);

  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 18), matAro);
  aro.rotation.x = Math.PI / 2;
  aro.position.set(-signo * 0.56, 2.92, 0);

  const red = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.18, 0.48, 10, 2, true), matRed);
  red.position.set(-signo * 0.56, 2.66, 0);

  grupo.add(poste, brazo, tablero, recuadro, aro, red);
  grupo.position.set(ladoX, 0, 0);

  colisionadores.push({
    minX: Math.min(ladoX - 0.3, ladoX + signo * 1.1),
    maxX: Math.max(ladoX + 0.3, ladoX + signo * 1.1),
    minZ: -0.75,
    maxZ: 0.75,
  });

  return grupo;
}

function construirEntornoColegio(grupoColegio, colisionadores) {
  const { anchoCampo, largoCampo, mitadAncho, mitadLargo } = CONFIG.escenario;

  // Acera exterior del patio y jardín escolar
  const acera = new THREE.Mesh(
    new THREE.PlaneGeometry(anchoCampo + 16, largoCampo + 16),
    new THREE.MeshStandardMaterial({ color: 0xe9e1cf, roughness: 0.9 })
  );
  acera.rotation.x = -Math.PI / 2;
  acera.position.y = -0.025;
  acera.receiveShadow = true;
  grupoColegio.add(acera);

  const jardin = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x7cb838, roughness: 0.95 })
  );
  jardin.rotation.x = -Math.PI / 2;
  jardin.position.y = -0.05;
  grupoColegio.add(jardin);

  // Muro bajo de ladrillo con verja escolar rodeando el patio
  const matLadrillo = new THREE.MeshStandardMaterial({ color: 0xc97349, roughness: 0.85 });
  const matReja = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 });
  const matRemate = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.75 });

  const crearMuroEscolar = (w, h, d, x, z) => {
    const tramo = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.52, d), matLadrillo);
    base.position.y = 0.26;
    base.castShadow = true;
    base.receiveShadow = true;

    const cornisa = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.09, d + 0.04), matRemate);
    cornisa.position.y = 0.54;

    const barraSup = new THREE.Mesh(
      new THREE.BoxGeometry(w >= d ? w : 0.08, 0.07, d > w ? d : 0.08),
      matReja
    );
    barraSup.position.y = 1.15;

    tramo.add(base, cornisa, barraSup);

    const esHorizontal = w >= d;
    const largo = esHorizontal ? w : d;
    const numBarrotes = Math.max(2, Math.floor(largo / 0.85));
    const barroteGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6);
    for (let i = 0; i <= numBarrotes; i++) {
      const t = -largo / 2 + (largo * i) / numBarrotes;
      const barrote = new THREE.Mesh(barroteGeo, matReja);
      barrote.position.set(esHorizontal ? t : 0, 0.85, esHorizontal ? 0 : t);
      tramo.add(barrote);
    }

    tramo.position.set(x, 0, z);
    grupoColegio.add(tramo);
    colisionadores.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2,
    });
  };

  const anchoPuerta = CONFIG.escenario.puerta.ancho + 1.2;
  const tramoNorte = (anchoCampo - anchoPuerta) / 2;
  crearMuroEscolar(tramoNorte, 0.85, 0.35, -mitadAncho + tramoNorte / 2, -mitadLargo - 0.45);
  crearMuroEscolar(tramoNorte, 0.85, 0.35, mitadAncho - tramoNorte / 2, -mitadLargo - 0.45);
  crearMuroEscolar(anchoCampo, 0.85, 0.35, 0, mitadLargo + 0.45);
  crearMuroEscolar(0.35, 0.85, largoCampo, -mitadAncho - 0.45, 0);
  crearMuroEscolar(0.35, 0.85, largoCampo, mitadAncho + 0.45, 0);

  // Edificio del colegio al norte (detrás de la puerta) y ala oeste
  const matFachada = new THREE.MeshStandardMaterial({ color: 0xf7e7c4, roughness: 0.82 });
  const matTejado = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.72 });
  const matVentana = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.2, metalness: 0.25 });
  const matMarcoVent = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
  const matReloj = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.3 });

  const bloqueNorte = new THREE.Mesh(new THREE.BoxGeometry(36, 5.2, 4.8), matFachada);
  bloqueNorte.position.set(0, 2.6, -18.2);
  bloqueNorte.castShadow = true;
  bloqueNorte.receiveShadow = true;
  grupoColegio.add(bloqueNorte);

  const tejadoNorte = new THREE.Mesh(new THREE.BoxGeometry(37.2, 0.9, 5.6), matTejado);
  tejadoNorte.position.set(0, 5.55, -18.2);
  grupoColegio.add(tejadoNorte);

  // Frontón del reloj encima de la salida del colegio
  const fronton = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.1, 5.0), matFachada);
  fronton.position.set(0, 6.1, -18.0);
  const tejadoFronton = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.9, 4), matTejado);
  tejadoFronton.rotation.y = Math.PI / 4;
  tejadoFronton.position.set(0, 7.9, -18.0);
  const reloj = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.14, 18), matReloj);
  reloj.rotation.x = Math.PI / 2;
  reloj.position.set(0, 6.2, -15.45);
  const aguja1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.06), matReja);
  aguja1.position.set(0, 6.35, -15.36);
  const aguja2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.06), matReja);
  aguja2.position.set(0.14, 6.2, -15.36);
  grupoColegio.add(fronton, tejadoFronton, reloj, aguja1, aguja2);

  // Ventanas de las aulas en la fachada norte
  for (let wx = -15; wx <= 15; wx += 4.2) {
    if (Math.abs(wx) < 3.4) continue;
    for (const wy of [1.8, 3.8]) {
      const marco = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.2, 0.14), matMarcoVent);
      marco.position.set(wx, wy, -15.75);
      const cristal = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.94, 0.18), matVentana);
      cristal.position.set(wx, wy, -15.73);
      grupoColegio.add(marco, cristal);
    }
  }

  // Ala oeste del colegio
  const bloqueOeste = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.8, 22), matFachada);
  bloqueOeste.position.set(-23.2, 2.4, -3.5);
  bloqueOeste.castShadow = true;
  const tejadoOeste = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.85, 23), matTejado);
  tejadoOeste.position.set(-23.2, 5.15, -3.5);
  grupoColegio.add(bloqueOeste, tejadoOeste);

  for (let wz = -11; wz <= 4; wz += 4.5) {
    const marco = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 1.8), matMarcoVent);
    marco.position.set(-20.85, 2.8, wz);
    const cristal = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.96, 1.48), matVentana);
    cristal.position.set(-20.83, 2.8, wz);
    grupoColegio.add(marco, cristal);
  }

  // Bancos de patio en los laterales exteriores
  const matMadera = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 });
  for (const bx of [-10, 10]) {
    const banco = new THREE.Group();
    const asiento = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.65), matMadera);
    asiento.position.y = 0.46;
    asiento.castShadow = true;
    const pata1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.55), matReja);
    pata1.position.set(-1.05, 0.22, 0);
    const pata2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.55), matReja);
    pata2.position.set(1.05, 0.22, 0);
    banco.add(asiento, pata1, pata2);
    banco.position.set(bx, 0, mitadLargo + 2.2);
    grupoColegio.add(banco);
  }

  // Árboles del patio escolar y nubes
  const posArboles = [
    [-21, -15.2],
    [21, -15.2],
    [23.5, -7],
    [23.5, 4],
    [23.5, 14],
    [-14, 18.5],
    [0, 18.5],
    [14, 18.5],
  ];
  const matTronco = new THREE.MeshStandardMaterial({ color: 0x8c5630, roughness: 0.9 });
  const matHoja1 = new THREE.MeshStandardMaterial({ color: 0x55a82a, roughness: 0.84 });
  const matHoja2 = new THREE.MeshStandardMaterial({ color: 0x86cc3a, roughness: 0.84 });
  for (const [ax, az] of posArboles) {
    const arbol = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 2.4, 8), matTronco);
    tr.position.y = 1.2;
    tr.castShadow = true;
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 9), matHoja1);
    c1.position.y = 3.0;
    c1.scale.set(1.1, 0.88, 1.0);
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 9), matHoja2);
    c2.position.set(0.75, 2.75, 0.2);
    arbol.add(tr, c1, c2);
    arbol.position.set(ax, 0, az);
    grupoColegio.add(arbol);
  }

  grupoColegio.add(construirNube(-10, 13.5, -26, 1.2));
  grupoColegio.add(construirNube(11, 14.0, -27, 1.35));
}

export function crearEscena(contenedor) {
  const isSoftwareGl = detectarSoftwareWebGL();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(contenedor.clientWidth, contenedor.clientHeight);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedor.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const colorCielo = 0xbfe8fb;
  scene.background = new THREE.Color(colorCielo);
  scene.fog = new THREE.Fog(0xdff2d8, 44, 92);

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

  // Iluminación diurna soleada y alegre
  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x73b034, 0.88);
  scene.add(hemi);

  const luzSol = new THREE.DirectionalLight(0xfff7dc, 1.62);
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

  const luzContra = new THREE.DirectionalLight(0xcbe8ff, 0.48);
  luzContra.position.set(-16, 12, -18);
  scene.add(luzContra);

  // Contenedores por escenario (Nivel 1: Día del Deporte | Nivel 2: Día de Colegio)
  const grupoDeporte = new THREE.Group();
  const grupoColegio = new THREE.Group();
  grupoColegio.visible = false;
  scene.add(grupoDeporte, grupoColegio);

  // --- Escenario 1: Día del Deporte ---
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
  grupoDeporte.add(campo);

  const colisionadoresDeporte = [];
  const texturaRed = crearTexturaRed();
  grupoDeporte.add(construirPorteria(-CONFIG.escenario.mitadAncho, texturaRed, colisionadoresDeporte));
  grupoDeporte.add(construirPorteria(CONFIG.escenario.mitadAncho, texturaRed, colisionadoresDeporte));

  const puerta = construirPuerta();
  scene.add(puerta.grupo);

  construirEntornoEstadio(grupoDeporte, colisionadoresDeporte);

  // Pelotas sobre el césped
  const texturaBalon = crearTexturaBalon();
  const texturaSombra = crearTexturaSombraContacto();
  const matBalon = new THREE.MeshStandardMaterial({
    map: texturaBalon,
    roughness: 0.42,
    metalness: 0.06,
  });
  const pelotasDeporte = [];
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
    grupoDeporte.add(grupoBalon);
    pelotasDeporte.push({ grupo: grupoBalon, esfera, radio: radioBalon });
  }

  // --- Escenario 2: Día de Colegio (patio de colegio) ---
  const texturaPatio = crearTexturaPatioColegio(maxAnisotropia);
  const patio = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.escenario.anchoCampo + 3.2, CONFIG.escenario.largoCampo + 2.4),
    new THREE.MeshStandardMaterial({
      map: texturaPatio,
      roughness: 0.86,
      metalness: 0.02,
    })
  );
  patio.rotation.x = -Math.PI / 2;
  patio.position.y = 0;
  patio.receiveShadow = true;
  grupoColegio.add(patio);

  const colisionadoresColegio = [];
  grupoColegio.add(construirCanasta(-CONFIG.escenario.mitadAncho, colisionadoresColegio));
  grupoColegio.add(construirCanasta(CONFIG.escenario.mitadAncho, colisionadoresColegio));
  construirEntornoColegio(grupoColegio, colisionadoresColegio);

  const matBaloncesto = new THREE.MeshStandardMaterial({
    map: crearTexturaBaloncesto(),
    roughness: 0.55,
    metalness: 0.04,
  });
  const pelotasColegio = [];
  for (const pos of CONFIG.escenario.pelotas) {
    const grupoBalon = new THREE.Group();
    grupoBalon.position.set(pos.x, 0, pos.z);

    const esfera = new THREE.Mesh(new THREE.SphereGeometry(radioBalon, 20, 16), matBaloncesto);
    esfera.position.y = radioBalon;
    esfera.castShadow = true;

    const sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(radioBalon * 2.2, radioBalon * 2.2),
      new THREE.MeshBasicMaterial({ map: texturaSombra, transparent: true, depthWrite: false, opacity: 0.75 })
    );
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.02;

    grupoBalon.add(esfera, sombra);
    grupoColegio.add(grupoBalon);
    pelotasColegio.push({ grupo: grupoBalon, esfera, radio: radioBalon });
  }

  // --- Plataformas del Nivel 3: Día de Excursión (sobre el patio de colegio) ---
  const grupoPlataformasExcursion = new THREE.Group();
  grupoPlataformasExcursion.visible = false;
  scene.add(grupoPlataformasExcursion);

  const plataformasExcursion = [];
  const matBasePlat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
  const matBordePlat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });

  for (const def of CONFIG.niveles.excursion.plataformas) {
    const grupoPlat = new THREE.Group();
    grupoPlat.position.set(def.x, 0, def.z);

    const cuerpo = new THREE.Mesh(
      new THREE.BoxGeometry(def.ancho - 0.14, def.altura - 0.12, def.prof - 0.14),
      matBasePlat
    );
    cuerpo.position.y = (def.altura - 0.12) / 2;
    cuerpo.castShadow = true;
    cuerpo.receiveShadow = true;

    const cubierta = new THREE.Mesh(
      new THREE.BoxGeometry(def.ancho, 0.14, def.prof),
      new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.48 })
    );
    cubierta.position.y = def.altura - 0.07;
    cubierta.castShadow = true;
    cubierta.receiveShadow = true;

    const ribete = new THREE.Mesh(
      new THREE.BoxGeometry(def.ancho + 0.04, 0.04, def.prof + 0.04),
      matBordePlat
    );
    ribete.position.y = def.altura - 0.14;

    grupoPlat.add(cuerpo, cubierta, ribete);
    grupoPlataformasExcursion.add(grupoPlat);

    plataformasExcursion.push({
      minX: def.x - def.ancho / 2,
      maxX: def.x + def.ancho / 2,
      minZ: def.z - def.prof / 2,
      maxZ: def.z + def.prof / 2,
      altura: def.altura,
    });
  }

  let colisionadoresActivos = colisionadoresDeporte;
  let pelotasActivas = pelotasDeporte;
  let plataformasActivas = [];

  function establecerEscenario(tipo) {
    const esPatio = tipo === 'colegio' || tipo === 'excursion';
    const esExcursion = tipo === 'excursion';
    grupoDeporte.visible = !esPatio;
    grupoColegio.visible = esPatio;
    grupoPlataformasExcursion.visible = esExcursion;
    colisionadoresActivos = esPatio ? colisionadoresColegio : colisionadoresDeporte;
    pelotasActivas = esPatio ? pelotasColegio : pelotasDeporte;
    plataformasActivas = esExcursion ? plataformasExcursion : [];

    if (esPatio) {
      scene.background.setHex(0xc7ecfc);
      scene.fog.color.setHex(0xe8f4ee);
    } else {
      scene.background.setHex(0xbfe8fb);
      scene.fog.color.setHex(0xdff2d8);
    }
  }

  function obtenerAlturaPlataforma(x, z) {
    let maxY = 0;
    for (const p of plataformasActivas) {
      if (x >= p.minX && x <= p.maxX && z >= p.minZ && z <= p.maxZ) {
        if (p.altura > maxY) maxY = p.altura;
      }
    }
    return maxY;
  }

  function obtenerAlturaSuelo(x, z, actualY) {
    let maxY = 0;
    const margen = CONFIG.jugador.radioColision * 0.45;
    for (const p of plataformasActivas) {
      if (
        x >= p.minX - margen &&
        x <= p.maxX + margen &&
        z >= p.minZ - margen &&
        z <= p.maxZ + margen &&
        actualY >= p.altura - 0.35
      ) {
        if (p.altura > maxY) maxY = p.altura;
      }
    }
    return maxY;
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

    // Colisión AABB contra porterías/canastas y vallas/muros
    for (const caja of colisionadoresActivos) {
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

    // Colisión lateral contra plataformas cuando no se ha saltado lo suficiente
    for (const plat of plataformasActivas) {
      if (posicion.y >= plat.altura - 0.35) continue;
      const cx = THREE.MathUtils.clamp(posicion.x, plat.minX, plat.maxX);
      const cz = THREE.MathUtils.clamp(posicion.z, plat.minZ, plat.maxZ);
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
    for (const b of pelotasActivas) {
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
    establecerEscenario,
    obtenerAlturaPlataforma,
    obtenerAlturaSuelo,
    actualizarTamano,
    actualizarPuerta,
    resolverColisionesEstaticas,
  };
}
