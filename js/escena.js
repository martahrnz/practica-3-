import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';
import { construirEntornoMontana } from './montana_excursion.js';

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

function crearTexturaBrilloRadial(colorCentro, colorMedio, colorBorde = 'rgba(0,0,0,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, colorCentro);
  grad.addColorStop(0.35, colorMedio);
  grad.addColorStop(1, colorBorde);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function construirFarola(x, z, rotY, texturaHalo, texturaSueloLuz) {
  const grupo = new THREE.Group();
  grupo.position.set(x, 0, z);
  grupo.rotation.y = rotY;

  const matMetalBase = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.65,
    metalness: 0.52,
  });
  const matPoste = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.38,
    metalness: 0.72,
  });
  const matBombilla = new THREE.MeshStandardMaterial({
    color: 0xfff3cf,
    emissive: 0xffc663,
    emissiveIntensity: 0,
    roughness: 0.2,
    metalness: 0.05,
  });

  // Base octogonal y cuello
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.36, 8), matMetalBase);
  base.position.y = 0.18;
  base.castShadow = true;
  base.receiveShadow = true;

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 8), matMetalBase);
  collar.position.y = 0.47;

  // Poste alto
  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.095, 3.35, 10), matPoste);
  poste.position.y = 2.24;
  poste.castShadow = true;

  // Brazo orientado hacia el interior del campo/patio (+Z local)
  const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.78), matPoste);
  soporte.position.set(0, 3.86, 0.32);
  soporte.castShadow = true;

  const tirante = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.58), matMetalBase);
  tirante.position.set(0, 3.68, 0.2);
  tirante.rotation.x = -0.6;

  // Caperuza y globo luminoso
  const caperuza = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.2, 8), matMetalBase);
  caperuza.position.set(0, 3.84, 0.66);

  const globo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), matBombilla);
  globo.position.set(0, 3.62, 0.66);

  // Halo suave aditivo alrededor de la bombilla
  const matHalo = new THREE.SpriteMaterial({
    map: texturaHalo,
    color: 0xffd17a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const halo = new THREE.Sprite(matHalo);
  halo.position.set(0, 3.62, 0.66);
  halo.scale.set(2.9, 2.9, 1);

  // Charco de luz cálida en el suelo frente a la farola
  const matCharco = new THREE.MeshBasicMaterial({
    map: texturaSueloLuz,
    color: 0xffcf78,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const charco = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 7.6), matCharco);
  charco.rotation.x = -Math.PI / 2;
  charco.position.set(0, 0.032, 1.35);

  grupo.add(base, collar, poste, soporte, tirante, caperuza, globo, halo, charco);

  // Posición mundial del punto de luz para las PointLight compartidas
  const offsetLuz = new THREE.Vector3(0, 3.55, 0.9).applyAxisAngle(
    new THREE.Vector3(0, 1, 0),
    rotY
  );
  return {
    grupo,
    matBombilla,
    matHalo,
    matCharco,
    posLuz: new THREE.Vector3(x + offsetLuz.x, offsetLuz.y, z + offsetLuz.z),
  };
}

function construirBrasero(x, z, texturaHalo, texturaSueloLuz) {
  const grupo = new THREE.Group();
  grupo.position.set(x, 0, z);

  const matPiedra = new THREE.MeshStandardMaterial({
    color: 0x4b6349,
    roughness: 0.92,
    metalness: 0.02,
    flatShading: true,
  });
  const matHierro = new THREE.MeshStandardMaterial({
    color: 0x26292e,
    roughness: 0.48,
    metalness: 0.72,
  });
  const matBrasa = new THREE.MeshStandardMaterial({
    color: 0x3a1c12,
    emissive: 0xff4500,
    emissiveIntensity: 0.08,
    roughness: 0.85,
  });

  // Base circular de piedra musgosa
  const basePiedra = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.78, 0.18, 8), matPiedra);
  basePiedra.position.y = 0.09;
  basePiedra.castShadow = true;
  basePiedra.receiveShadow = true;
  grupo.add(basePiedra);

  // Tres patas de hierro forjado
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.35;
    const pata = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.74, 6), matHierro);
    pata.position.set(Math.cos(ang) * 0.36, 0.44, Math.sin(ang) * 0.36);
    pata.rotation.z = Math.cos(ang) * 0.28;
    pata.rotation.x = -Math.sin(ang) * 0.28;
    pata.castShadow = true;
    grupo.add(pata);
  }

  // Cuenco acampanado de hierro con LatheGeometry
  const perfilCuenco = [
    new THREE.Vector2(0.0, 0.56),
    new THREE.Vector2(0.28, 0.58),
    new THREE.Vector2(0.48, 0.72),
    new THREE.Vector2(0.56, 0.92),
    new THREE.Vector2(0.62, 0.96),
    new THREE.Vector2(0.52, 0.96),
    new THREE.Vector2(0.44, 0.78),
    new THREE.Vector2(0.0, 0.66),
  ];
  const cuenco = new THREE.Mesh(new THREE.LatheGeometry(perfilCuenco, 12), matHierro);
  cuenco.castShadow = true;
  cuenco.receiveShadow = true;
  grupo.add(cuenco);

  // Carbón y brasas incandescentes en el interior
  for (const [bx, by, bz, br] of [
    [0, 0.78, 0, 0.24],
    [-0.18, 0.79, 0.14, 0.17],
    [0.2, 0.78, -0.1, 0.18],
    [-0.12, 0.81, -0.18, 0.16],
    [0.14, 0.8, 0.18, 0.15],
  ]) {
    const brasa = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 0), matBrasa);
    brasa.position.set(bx, by, bz);
    brasa.scale.set(1.2, 0.65, 1.1);
    grupo.add(brasa);
  }

  // Llamas animadas en tres capas
  const grupoLlamas = new THREE.Group();
  grupoLlamas.position.y = 0.84;

  const matLlamaExt = new THREE.MeshBasicMaterial({
    color: 0xff5a1f,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const matLlamaMed = new THREE.MeshBasicMaterial({
    color: 0xffa624,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const matLlamaInt = new THREE.MeshBasicMaterial({
    color: 0xfff08a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const llamaExt = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.05, 8), matLlamaExt);
  llamaExt.position.y = 0.5;
  const llamaMed = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.78, 7), matLlamaMed);
  llamaMed.position.set(0.03, 0.38, 0.02);
  const llamaInt = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.48, 6), matLlamaInt);
  llamaInt.position.set(-0.02, 0.24, -0.02);

  grupoLlamas.add(llamaExt, llamaMed, llamaInt);
  grupoLlamas.scale.setScalar(0.01);
  grupo.add(grupoLlamas);

  // Halo cálido flotante sobre el fuego
  const matHalo = new THREE.SpriteMaterial({
    map: texturaHalo,
    color: 0xff8c3a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const halo = new THREE.Sprite(matHalo);
  halo.position.y = 1.25;
  halo.scale.set(3.2, 3.2, 1);
  grupo.add(halo);

  // Resplandor cálido en el suelo alrededor del brasero
  const matCharco = new THREE.MeshBasicMaterial({
    map: texturaSueloLuz,
    color: 0xff8838,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const charco = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), matCharco);
  charco.rotation.x = -Math.PI / 2;
  charco.position.y = 0.032;
  grupo.add(charco);

  return {
    grupo,
    matBrasa,
    grupoLlamas,
    matLlamaExt,
    matLlamaMed,
    matLlamaInt,
    halo,
    matHalo,
    matCharco,
    fase: (x * 0.73 + z * 0.41),
    posLuz: new THREE.Vector3(x, 1.85, z),
  };
}

function construirLuciernagas(cantidad, texturaGlow) {
  const posiciones = new Float32Array(cantidad * 3);
  const colores = new Float32Array(cantidad * 3);
  const datos = [];

  for (let i = 0; i < cantidad; i++) {
    const baseX = (Math.random() - 0.5) * 40;
    const baseZ = (Math.random() - 0.5) * 29 - 1.2;
    const baseY = 0.65 + Math.random() * 2.9;

    posiciones[i * 3] = baseX;
    posiciones[i * 3 + 1] = baseY;
    posiciones[i * 3 + 2] = baseZ;

    colores[i * 3] = 0.9;
    colores[i * 3 + 1] = 1.0;
    colores[i * 3 + 2] = 0.4;

    datos.push({
      baseX,
      baseY,
      baseZ,
      ampX: 0.65 + Math.random() * 1.4,
      ampY: 0.28 + Math.random() * 0.55,
      ampZ: 0.65 + Math.random() * 1.3,
      vel: 0.55 + Math.random() * 0.9,
      velParpadeo: 1.8 + Math.random() * 2.8,
      fase: Math.random() * Math.PI * 2,
      tinteCalido: Math.random() > 0.45,
    });
  }

  const geometria = new THREE.BufferGeometry();
  const attrPos = new THREE.BufferAttribute(posiciones, 3);
  const attrCol = new THREE.BufferAttribute(colores, 3);
  geometria.setAttribute('position', attrPos);
  geometria.setAttribute('color', attrCol);

  const material = new THREE.PointsMaterial({
    size: 16,
    sizeAttenuation: false,
    map: texturaGlow,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const puntos = new THREE.Points(geometria, material);
  puntos.frustumCulled = false;

  return { puntos, material, attrPos, attrCol, datos };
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

function crearTexturaSueloMontana(maxAnisotropia) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1365;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Base de pradera de montaña en tonos verdes ricos y naturales
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#2d7a31');
  grad.addColorStop(0.5, '#3d943c');
  grad.addColorStop(1, '#2f8034');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Manchas orgánicas de hierba alpina y musgo en distintos verdes
  const tonos = [
    'rgba(34, 102, 42, 0.34)',
    'rgba(78, 168, 66, 0.32)',
    'rgba(104, 194, 82, 0.25)',
    'rgba(24, 82, 34, 0.28)',
  ];
  for (let i = 0; i < 65; i++) {
    const rx = ((i * 313) % w);
    const ry = ((i * 547) % h);
    const rad = 110 + ((i * 71) % 160);
    ctx.fillStyle = tonos[i % tonos.length];
    ctx.beginPath();
    ctx.ellipse(rx, ry, rad * 1.35, rad * 0.85, (i % 6) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sendero suave de montaña hacia la puerta norte en verde oliva/musgo claro
  ctx.strokeStyle = 'rgba(130, 186, 94, 0.42)';
  ctx.lineWidth = 175;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.92);
  ctx.bezierCurveTo(w * 0.43, h * 0.68, w * 0.57, h * 0.36, w * 0.5, h * 0.04);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(156, 206, 114, 0.32)';
  ctx.lineWidth = 96;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.92);
  ctx.bezierCurveTo(w * 0.43, h * 0.68, w * 0.57, h * 0.36, w * 0.5, h * 0.04);
  ctx.stroke();

  // Briznas, tréboles y piedrecitas de montaña
  for (let i = 0; i < 7500; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle =
      i % 5 === 0
        ? 'rgba(182, 232, 134, 0.22)'
        : i % 2 === 0
          ? 'rgba(20, 72, 28, 0.16)'
          : 'rgba(116, 198, 90, 0.14)';
    ctx.fillRect(x, y, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropia;
  return tex;
}

function crearTexturaPiedraMusgosa() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#5c7559';
  ctx.fillRect(0, 0, 256, 128);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(62, 126, 56, 0.5)' : 'rgba(120, 140, 118, 0.38)';
    ctx.beginPath();
    ctx.arc((i * 47) % 256, (i * 29) % 128, 10 + (i % 14), 0, Math.PI * 2);
    ctx.fill();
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

function construirEntornoColegio(grupoColegio, grupoDecoradoColegio, colisionadores) {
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
  grupoDecoradoColegio.add(jardin);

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
  grupoDecoradoColegio.add(bloqueNorte);

  const tejadoNorte = new THREE.Mesh(new THREE.BoxGeometry(37.2, 0.9, 5.6), matTejado);
  tejadoNorte.position.set(0, 5.55, -18.2);
  grupoDecoradoColegio.add(tejadoNorte);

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
  grupoDecoradoColegio.add(fronton, tejadoFronton, reloj, aguja1, aguja2);

  // Ventanas de las aulas en la fachada norte
  for (let wx = -15; wx <= 15; wx += 4.2) {
    if (Math.abs(wx) < 3.4) continue;
    for (const wy of [1.8, 3.8]) {
      const marco = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.2, 0.14), matMarcoVent);
      marco.position.set(wx, wy, -15.75);
      const cristal = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.94, 0.18), matVentana);
      cristal.position.set(wx, wy, -15.73);
      grupoDecoradoColegio.add(marco, cristal);
    }
  }

  // Ala oeste del colegio
  const bloqueOeste = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.8, 22), matFachada);
  bloqueOeste.position.set(-23.2, 2.4, -3.5);
  bloqueOeste.castShadow = true;
  const tejadoOeste = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.85, 23), matTejado);
  tejadoOeste.position.set(-23.2, 5.15, -3.5);
  grupoDecoradoColegio.add(bloqueOeste, tejadoOeste);

  for (let wz = -11; wz <= 4; wz += 4.5) {
    const marco = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 1.8), matMarcoVent);
    marco.position.set(-20.85, 2.8, wz);
    const cristal = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.96, 1.48), matVentana);
    cristal.position.set(-20.83, 2.8, wz);
    grupoDecoradoColegio.add(marco, cristal);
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
    grupoDecoradoColegio.add(banco);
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
    grupoDecoradoColegio.add(arbol);
  }

  grupoDecoradoColegio.add(construirNube(-10, 13.5, -26, 1.2));
  grupoDecoradoColegio.add(construirNube(11, 14.0, -27, 1.35));
}

function construirDecoradoExcursion(grupoExcursion, grupoDecoradoExcursion, colisionadoresExcursion) {
  const { anchoCampo, largoCampo, mitadAncho, mitadLargo } = CONFIG.escenario;

  // Pradera montañosa en tonos verdes más profundos y frescos rodeando la zona de excursión
  const pradera = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x2a732a, roughness: 0.95 })
  );
  pradera.rotation.x = -Math.PI / 2;
  pradera.position.y = -0.04;
  pradera.receiveShadow = true;
  grupoDecoradoExcursion.add(pradera);

  // Valla rústica de sendero de montaña con zócalo de roca musgosa verde (mismas dimensiones que el perímetro)
  const matRocaBorde = new THREE.MeshStandardMaterial({ color: 0x457343, roughness: 0.9, flatShading: true });
  const matMaderaBorde = new THREE.MeshStandardMaterial({ color: 0x7c4a26, roughness: 0.8 });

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

  // Gama amplia de verdes naturales para cordillera y laderas
  const tonosMontaña = [
    0x14532d, // verde bosque intenso
    0x1b6b33, // verde abeto oscuro
    0x238239, // verde pino profundo
    0x2f9942, // verde montaña medio
    0x43ad4b, // verde ladera vivo
    0x5bc258, // verde prado alto
  ];
  const matCimaVerde = new THREE.MeshStandardMaterial({
    color: 0x74d162,
    roughness: 0.85,
    flatShading: true,
  });

  const crearMontaña = (x, z, radio, altura, colorHex, lados = 7, rotY = 0.2) => {
    const grupoM = new THREE.Group();
    const matM = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.88,
      flatShading: true,
    });
    const cono = new THREE.Mesh(new THREE.ConeGeometry(radio, altura, lados), matM);
    cono.position.y = altura / 2 - 0.1;
    cono.rotation.y = rotY;
    cono.castShadow = true;
    cono.receiveShadow = true;
    grupoM.add(cono);

    // Cumbre en un verde más claro para marcar el relieve montañoso
    const cima = new THREE.Mesh(
      new THREE.ConeGeometry(radio * 0.38, altura * 0.35, lados),
      matCimaVerde
    );
    cima.position.y = altura * 0.82 - 0.1;
    cima.rotation.y = rotY;
    grupoM.add(cima);

    grupoM.position.set(x, 0, z);
    grupoDecoradoExcursion.add(grupoM);
  };

  // Primera línea de montaña pegada al fondo norte (visible justo detrás de la puerta y muro norte)
  crearMontaña(-18.5, -17.2, 4.4, 7.6, tonosMontaña[4], 7, 0.35);
  crearMontaña(-11.5, -17.0, 4.5, 8.4, tonosMontaña[3], 8, 0.7);
  crearMontaña(-5.2, -16.8, 4.1, 7.2, tonosMontaña[5], 7, 0.15);
  crearMontaña(0, -17.8, 4.7, 9.2, tonosMontaña[2], 8, 0.5);
  crearMontaña(5.6, -16.8, 4.1, 7.4, tonosMontaña[4], 7, 0.9);
  crearMontaña(11.8, -17.2, 4.6, 8.6, tonosMontaña[3], 7, 0.25);
  crearMontaña(18.5, -17.0, 4.4, 7.5, tonosMontaña[5], 8, 0.6);

  // Segunda línea norte más alta y densa (sin huecos entre picos)
  crearMontaña(-22.0, -23.0, 7.2, 13.5, tonosMontaña[1], 8, 0.2);
  crearMontaña(-14.0, -23.5, 7.5, 15.0, tonosMontaña[0], 7, 0.65);
  crearMontaña(-6.0, -24.0, 7.8, 16.2, tonosMontaña[2], 8, 0.1);
  crearMontaña(2.5, -24.2, 8.0, 16.8, tonosMontaña[1], 7, 0.45);
  crearMontaña(11.0, -23.5, 7.6, 15.2, tonosMontaña[0], 8, 0.8);
  crearMontaña(19.5, -22.5, 7.2, 13.2, tonosMontaña[2], 7, 0.3);

  // Cumbres lejanas de gran altura (horizonte norte-noroeste)
  crearMontaña(-18.0, -31.0, 10.5, 20.5, tonosMontaña[0], 8, 0.4);
  crearMontaña(-4.0, -32.0, 11.5, 22.0, tonosMontaña[1], 8, 0.75);
  crearMontaña(10.5, -31.0, 10.8, 19.8, tonosMontaña[0], 7, 0.2);

  // Primera línea de montaña pegada al lado oeste (visible desde el inicio en la parte izquierda)
  crearMontaña(-22.8, -12.0, 4.2, 7.5, tonosMontaña[4], 7, 0.5);
  crearMontaña(-22.6, -6.0, 4.3, 8.2, tonosMontaña[3], 8, 0.15);
  crearMontaña(-22.8, 0.2, 4.2, 7.6, tonosMontaña[5], 7, 0.75);
  crearMontaña(-22.6, 6.2, 4.3, 8.0, tonosMontaña[3], 8, 0.35);
  crearMontaña(-22.4, 12.0, 4.0, 6.8, tonosMontaña[4], 7, 0.6);

  // Segunda línea oeste más alta
  crearMontaña(-28.8, -16.5, 7.4, 14.2, tonosMontaña[0], 8, 0.3);
  crearMontaña(-29.2, -8.5, 7.8, 15.8, tonosMontaña[1], 7, 0.7);
  crearMontaña(-29.0, -0.5, 7.6, 15.0, tonosMontaña[2], 8, 0.2);
  crearMontaña(-28.8, 7.8, 7.2, 13.8, tonosMontaña[1], 7, 0.55);
  crearMontaña(-27.8, 15.0, 6.4, 11.4, tonosMontaña[2], 7, 0.85);

  // Colinas y estribaciones verdes bajas al pie de las montañas
  const colinas = [
    [-15.2, -14.2, 2.8, 0.55, tonosMontaña[5]],
    [-8.5, -14.4, 2.9, 0.52, tonosMontaña[4]],
    [8.5, -14.4, 2.9, 0.52, tonosMontaña[5]],
    [15.2, -14.2, 2.8, 0.55, tonosMontaña[4]],
    [-19.8, -9.2, 2.7, 0.5, tonosMontaña[5]],
    [-19.8, -2.8, 2.8, 0.54, tonosMontaña[4]],
    [-19.8, 3.6, 2.7, 0.5, tonosMontaña[5]],
    [-19.8, 9.6, 2.6, 0.48, tonosMontaña[4]],
    [21.6, -12.5, 3.4, 0.5, tonosMontaña[3]],
    [22.0, -6.5, 3.2, 0.46, tonosMontaña[4]],
  ];
  for (const [cx, cz, cr, sy, col] of colinas) {
    const loma = new THREE.Mesh(
      new THREE.SphereGeometry(cr, 12, 9, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, flatShading: true })
    );
    loma.scale.set(1.25, sy, 1.0);
    loma.position.set(cx, -0.1, cz);
    loma.receiveShadow = true;
    grupoDecoradoExcursion.add(loma);
  }

  // Rocas musgosas verdes al pie de las laderas
  const matRocaVerde = new THREE.MeshStandardMaterial({
    color: 0x3b6e3a,
    roughness: 0.92,
    flatShading: true,
  });
  for (const [rx, rz, rs] of [
    [-12.4, -13.7, 0.72],
    [-4.2, -13.9, 0.65],
    [4.4, -13.9, 0.68],
    [12.6, -13.7, 0.74],
    [-19.6, -6.2, 0.7],
    [-19.6, 1.2, 0.65],
    [-19.5, 7.6, 0.72],
  ]) {
    const roca = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), matRocaVerde);
    roca.position.set(rx, rs * 0.35, rz);
    roca.scale.set(1.3, 0.75, 1.0);
    roca.rotation.y = rx * 0.4;
    roca.castShadow = true;
    grupoDecoradoExcursion.add(roca);
  }

  // Pinos de montaña en tonos verdes variados rodeando todo el borde del patio
  const matTroncoPino = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.9 });
  const matsPino = [
    new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: 0x1b6e32, roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: 0x2a8a3d, roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ color: 0x45a849, roughness: 0.82 }),
  ];

  const posPinos = [
    [-17.2, -13.9, 1.05, 0],
    [-13.8, -14.2, 0.9, 2],
    [-9.6, -14.0, 1.15, 1],
    [-5.8, -14.2, 0.95, 3],
    [5.8, -14.2, 0.98, 2],
    [9.8, -14.0, 1.15, 0],
    [13.8, -14.2, 0.92, 3],
    [17.4, -13.9, 1.08, 1],
    [-19.8, -11.4, 1.05, 1],
    [-20.1, -7.8, 1.18, 0],
    [-19.8, -4.0, 0.94, 3],
    [-20.1, 0.0, 1.15, 2],
    [-19.8, 4.2, 1.0, 0],
    [-20.0, 8.2, 1.12, 3],
    [-19.7, 11.8, 0.95, 1],
    [20.2, -11.2, 0.98, 2],
    [20.4, -6.5, 0.92, 1],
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

  grupoDecoradoExcursion.add(construirNube(-10, 13.5, -22, 1.15));
  grupoDecoradoExcursion.add(construirNube(8, 14.2, -23, 1.25));
  grupoDecoradoExcursion.add(construirNube(-24, 12.8, -4, 1.1));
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

  // 4 PointLight compartidas entre niveles para iluminar de noche desde farolas/braseros sin recargar shaders
  const lucesNocturnas = [];
  for (let i = 0; i < 4; i++) {
    const luz = new THREE.PointLight(0xffc970, 0, 32, 1.15);
    luz.visible = false;
    scene.add(luz);
    lucesNocturnas.push(luz);
  }

  // Texturas radiales procedurales para brillos de sol, farolas, braseros y luciérnagas
  const texturaHaloLuz = crearTexturaBrilloRadial(
    'rgba(255, 250, 220, 0.95)',
    'rgba(255, 210, 120, 0.42)'
  );
  const texturaCharcoLuz = crearTexturaBrilloRadial(
    'rgba(255, 232, 165, 0.58)',
    'rgba(255, 185, 85, 0.18)'
  );
  const texturaLuciernaga = crearTexturaBrilloRadial(
    'rgba(255, 255, 200, 1.0)',
    'rgba(210, 255, 95, 0.65)'
  );

  // Astro solar visible en el horizonte (se mueve y cambia de color a lo largo del ciclo)
  const astroSolGrupo = new THREE.Group();
  const matSol = new THREE.MeshBasicMaterial({ color: 0xffe484, fog: false });
  const esferaSol = new THREE.Mesh(new THREE.SphereGeometry(2.15, 20, 16), matSol);
  const matHaloSol = new THREE.SpriteMaterial({
    map: texturaHaloLuz,
    color: 0xffd26a,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const haloSol = new THREE.Sprite(matHaloSol);
  haloSol.scale.set(10.5, 10.5, 1);
  astroSolGrupo.add(esferaSol, haloSol);
  scene.add(astroSolGrupo);

  // Contenedores por escenario (Nivel 1: Deporte | Nivel 2: Colegio | Nivel 3: Excursión)
  const grupoDeporte = new THREE.Group();
  const grupoColegio = new THREE.Group();
  const grupoDecoradoColegio = new THREE.Group();
  const grupoExcursion = new THREE.Group();
  const grupoDecoradoExcursion = new THREE.Group();
  grupoColegio.visible = false;
  grupoDecoradoColegio.visible = false;
  grupoExcursion.visible = false;
  grupoDecoradoExcursion.visible = false;
  scene.add(
    grupoDeporte,
    grupoColegio,
    grupoDecoradoColegio,
    grupoExcursion,
    grupoDecoradoExcursion
  );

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

  // Farolas del estadio (Día del Deporte)
  const coordsFarolas = [
    [-15.5, -13.3, 0],
    [-5.2, -13.3, 0],
    [5.2, -13.3, 0],
    [15.5, -13.3, 0],
    [-14.5, 13.3, Math.PI],
    [14.5, 13.3, Math.PI],
  ];
  const farolasDeporte = [];
  for (const [fx, fz, rot] of coordsFarolas) {
    const farola = construirFarola(fx, fz, rot, texturaHaloLuz, texturaCharcoLuz);
    grupoDeporte.add(farola.grupo);
    farolasDeporte.push(farola);
  }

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

  // Anillo indicador sutil bajo el balón más cercano cuando Foody puede chutar (Enter)
  const anilloChute = new THREE.Mesh(
    new THREE.RingGeometry(radioBalon + 0.16, radioBalon + 0.3, 28),
    new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  anilloChute.rotation.x = -Math.PI / 2;
  anilloChute.position.y = 0.035;
  anilloChute.visible = false;
  grupoDeporte.add(anilloChute);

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
    pelotasDeporte.push({
      grupo: grupoBalon,
      esfera,
      sombra,
      radio: radioBalon,
      origenX: pos.x,
      origenZ: pos.z,
      vx: 0,
      vy: 0,
      vz: 0,
      altura: 0,
      chutado: false,
      enPorteria: false,
      avisoSuprimido: false,
    });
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
  construirEntornoColegio(grupoColegio, grupoDecoradoColegio, colisionadoresColegio);

  // Farolas del patio escolar (Día de Colegio)
  const farolasColegio = [];
  for (const [fx, fz, rot] of coordsFarolas) {
    const farola = construirFarola(fx, fz, rot, texturaHaloLuz, texturaCharcoLuz);
    grupoColegio.add(farola.grupo);
    farolasColegio.push(farola);
  }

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

  // --- Escenario 3: Día de Excursión (montaña con lago alpino, cascada y puente tibetano) ---
  const colisionadoresExcursion = [];
  const grupoPlataformasExcursion = new THREE.Group();
  grupoPlataformasExcursion.visible = false;
  scene.add(grupoPlataformasExcursion);

  const plataformasExcursion = [];
  const entornoMontana = construirEntornoMontana(
    grupoExcursion,
    grupoDecoradoExcursion,
    grupoPlataformasExcursion,
    colisionadoresExcursion,
    plataformasExcursion,
    maxAnisotropia,
    construirNube
  );

  // Braseros de montaña y luciérnagas (se encienden/aparecen de noche en Día de Excursión)
  const coordsBraseros = [
    [-15.5, -13.1],
    [-7.7, -13.1],
    [7.8, -13.1],
    [15.6, -13.1],
    [-11.2, 13.3],
    [11.2, 13.3],
  ];
  const braserosExcursion = [];
  for (const [bx, bz] of coordsBraseros) {
    const brasero = construirBrasero(bx, bz, texturaHaloLuz, texturaCharcoLuz);
    grupoExcursion.add(brasero.grupo);
    braserosExcursion.push(brasero);
  }

  const luciernagas = construirLuciernagas(
    CONFIG.cicloDiaNoche.cantidadLuciernagas,
    texturaLuciernaga
  );
  grupoExcursion.add(luciernagas.puntos);

  const matPiedraMusgosa = new THREE.MeshStandardMaterial({
    map: crearTexturaPiedraMusgosa(),
    roughness: 0.85,
    metalness: 0.02,
  });
  const pelotasExcursion = [];
  for (const pos of CONFIG.escenario.pelotas) {
    // Mantiene despejados el lago alpino y el puente tibetano
    if (Math.abs(pos.z) < 3.6) continue;
    const grupoPiedra = new THREE.Group();
    grupoPiedra.position.set(pos.x, 0, pos.z);

    const esfera = new THREE.Mesh(new THREE.SphereGeometry(radioBalon, 16, 12), matPiedraMusgosa);
    esfera.position.y = radioBalon;
    esfera.castShadow = true;

    const sombra = new THREE.Mesh(
      new THREE.PlaneGeometry(radioBalon * 2.2, radioBalon * 2.2),
      new THREE.MeshBasicMaterial({ map: texturaSombra, transparent: true, depthWrite: false, opacity: 0.75 })
    );
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.02;

    grupoPiedra.add(esfera, sombra);
    grupoExcursion.add(grupoPiedra);
    pelotasExcursion.push({ grupo: grupoPiedra, esfera, radio: radioBalon });
  }

  let colisionadoresActivos = colisionadoresDeporte;
  let pelotasActivas = pelotasDeporte;
  let plataformasActivas = [];
  let escenarioActual = 'deporte';

  // Estado y paletas preasignadas del ciclo día/noche (cero GC por fotograma)
  let faseCiclo = CONFIG.cicloDiaNoche.faseInicial;
  let tiempoCiclo = 0;

  const _cCieloTmp = new THREE.Color();
  const _cNieblaTmp = new THREE.Color();
  const _cSolTmp = new THREE.Color();
  const _cHemiCieloTmp = new THREE.Color();
  const _cHemiSueloTmp = new THREE.Color();

  const PALETA_CIELO = {
    deporte: {
      dia: new THREE.Color(0xbfe8fb),
      nieblaDia: new THREE.Color(0xdff2d8),
      hemiSueloDia: new THREE.Color(0x73b034),
    },
    colegio: {
      dia: new THREE.Color(0xc7ecfc),
      nieblaDia: new THREE.Color(0xe8f4ee),
      hemiSueloDia: new THREE.Color(0x88b058),
    },
    excursion: {
      dia: new THREE.Color(0xa8dec0),
      nieblaDia: new THREE.Color(0xbde6c5),
      hemiSueloDia: new THREE.Color(0x3f8f3b),
    },
  };
  const C_CIELO_ALBA = new THREE.Color(0xffbfa3);
  const C_CIELO_ATARDECER = new THREE.Color(0xf78c52);
  const C_CIELO_NOCHE = new THREE.Color(0x0c1933);
  const C_NIEBLA_ATARDECER = new THREE.Color(0xe8a57a);
  const C_NIEBLA_NOCHE = new THREE.Color(0x112240);

  const C_SOL_ALBA = new THREE.Color(0xffb584);
  const C_SOL_DIA = new THREE.Color(0xfff7dc);
  const C_SOL_ATARDECER = new THREE.Color(0xff8438);
  const C_LUNA = new THREE.Color(0x8fb4f5);

  const C_HEMI_CIELO_DIA = new THREE.Color(0xe0f2fe);
  const C_HEMI_CIELO_ATARDECER = new THREE.Color(0xffc196);
  const C_HEMI_CIELO_NOCHE = new THREE.Color(0x284373);
  const C_HEMI_SUELO_NOCHE = new THREE.Color(0x13222e);

  const C_LUZ_FAROLA = new THREE.Color(0xffcb70);
  const C_LUZ_BRASERO = new THREE.Color(0xff8b3d);

  function smoothstep(a, b, x) {
    const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function configurarLucesNocturnasEscenario() {
    if (escenarioActual === 'excursion') {
      const indices = [0, 3, 4, 5];
      indices.forEach((idxBras, i) => {
        const b = braserosExcursion[idxBras];
        lucesNocturnas[i].position.copy(b.posLuz);
        lucesNocturnas[i].color.copy(C_LUZ_BRASERO);
      });
    } else {
      const lista = escenarioActual === 'colegio' ? farolasColegio : farolasDeporte;
      const indices = [0, 3, 4, 5];
      indices.forEach((idxFar, i) => {
        const f = lista[idxFar];
        lucesNocturnas[i].position.copy(f.posLuz);
        lucesNocturnas[i].color.copy(C_LUZ_FAROLA);
      });
    }
  }

  function aplicarCicloDiaNoche() {
    const f = faseCiclo; // 0 = amanecer, 0.25 = mediodía, 0.5 = atardecer, 0.75 = noche
    const paleta = PALETA_CIELO[escenarioActual] || PALETA_CIELO.deporte;

    // Elevación del sol en su órbita: >0 de día, <0 de noche
    const anguloSol = f * Math.PI * 2;
    const elevacion = Math.sin(anguloSol); // 1 en mediodía (0.25), -1 en medianoche (0.75)
    const cosAng = Math.cos(anguloSol);

    // Pesos de transición suaves
    const pesoDia = smoothstep(-0.08, 0.32, elevacion);
    const pesoNoche = 1 - smoothstep(-0.22, 0.14, elevacion);
    const pesoAtardecer = Math.exp(-Math.pow((f - 0.5) / 0.085, 2));
    const pesoAlba = Math.exp(-Math.pow((f < 0.5 ? f : f - 1.0) / 0.085, 2));

    // Cielo y niebla
    _cCieloTmp.copy(C_CIELO_NOCHE).lerp(paleta.dia, pesoDia);
    _cCieloTmp.lerp(C_CIELO_ALBA, pesoAlba * 0.72);
    _cCieloTmp.lerp(C_CIELO_ATARDECER, pesoAtardecer * 0.78);
    scene.background.copy(_cCieloTmp);

    _cNieblaTmp.copy(C_NIEBLA_NOCHE).lerp(paleta.nieblaDia, pesoDia);
    _cNieblaTmp.lerp(C_CIELO_ALBA, pesoAlba * 0.55);
    _cNieblaTmp.lerp(C_NIEBLA_ATARDECER, pesoAtardecer * 0.68);
    scene.fog.color.copy(_cNieblaTmp);

    // Movimiento del sol (de día) y transición a luz lunar (de noche)
    const { radioSol, alturaMaxSol } = CONFIG.cicloDiaNoche;
    const solX = cosAng * radioSol;
    const solY = elevacion * alturaMaxSol;
    const solZ = -18 + (1 - Math.abs(cosAng)) * 8;

    astroSolGrupo.position.set(solX * 0.95, solY * 0.78 + 1.5, -24);
    astroSolGrupo.visible = elevacion > -0.18;

    _cSolTmp.copy(C_SOL_DIA);
    _cSolTmp.lerp(C_SOL_ALBA, pesoAlba * 0.85);
    _cSolTmp.lerp(C_SOL_ATARDECER, pesoAtardecer * 0.92);
    matSol.color.copy(_cSolTmp);
    matHaloSol.color.copy(_cSolTmp);
    matHaloSol.opacity = THREE.MathUtils.clamp(smoothstep(-0.18, 0.12, elevacion) * 0.85, 0, 0.85);

    if (elevacion >= -0.04) {
      luzSol.position.set(solX, Math.max(5.5, solY), solZ + 22);
      luzSol.color.copy(_cSolTmp);
      luzSol.intensity = 0.55 + pesoDia * 1.15;
    } else {
      // Luna fría y suave para mantener legibles las siluetas y el escenario de noche
      luzSol.position.set(-cosAng * 20, 22, 16);
      luzSol.color.copy(C_LUNA);
      luzSol.intensity = 0.52;
    }

    // Luz hemisférica, contraluz y reflejos de entorno
    _cHemiCieloTmp.copy(C_HEMI_CIELO_NOCHE).lerp(C_HEMI_CIELO_DIA, pesoDia);
    _cHemiCieloTmp.lerp(C_HEMI_CIELO_ATARDECER, Math.max(pesoAlba, pesoAtardecer) * 0.6);
    _cHemiSueloTmp.copy(C_HEMI_SUELO_NOCHE).lerp(paleta.hemiSueloDia, pesoDia);
    hemi.color.copy(_cHemiCieloTmp);
    hemi.groundColor.copy(_cHemiSueloTmp);
    hemi.intensity = 0.34 + pesoDia * 0.56;

    luzContra.intensity = 0.18 + pesoDia * 0.3;
    scene.environmentIntensity = 0.24 + pesoDia * 0.76;

    // Intensidad nocturna suave para farolas, braseros y luciérnagas
    const factorNoche = smoothstep(-0.08, 0.52, pesoNoche);
    const lucesEncendidas = factorNoche > 0.02;

    for (let i = 0; i < lucesNocturnas.length; i++) {
      const luz = lucesNocturnas[i];
      luz.visible = lucesEncendidas;
      if (lucesEncendidas) {
        const parpadeo =
          escenarioActual === 'excursion'
            ? 0.88 + Math.sin(tiempoCiclo * 9.5 + i * 2.1) * 0.12
            : 1.0;
        const baseInt = escenarioActual === 'excursion' ? 8.2 : 7.2;
        luz.intensity = factorNoche * baseInt * parpadeo;
      }
    }

    // Farolas de Día del Deporte y Día de Colegio
    const farolasActivas =
      escenarioActual === 'colegio'
        ? farolasColegio
        : escenarioActual === 'deporte'
          ? farolasDeporte
          : null;
    if (farolasActivas) {
      for (const farola of farolasActivas) {
        farola.matBombilla.emissiveIntensity = factorNoche * 2.4;
        farola.matHalo.opacity = factorNoche * 0.82;
        farola.matCharco.opacity = factorNoche * 0.52;
      }
    }

    // Braseros y luciérnagas de Día de Excursión
    if (escenarioActual === 'excursion') {
      for (const b of braserosExcursion) {
        const onda =
          Math.sin(tiempoCiclo * 10.5 + b.fase) * 0.12 +
          Math.sin(tiempoCiclo * 17.3 + b.fase * 1.9) * 0.06;
        const flick = 1 + onda;

        b.matBrasa.emissiveIntensity = 0.08 + factorNoche * (1.85 * flick);
        b.matHalo.opacity = factorNoche * 0.82 * (0.9 + onda * 0.6);
        b.halo.scale.set(3.2 * flick, 3.2 * flick, 1);
        b.matCharco.opacity = factorNoche * 0.56 * flick;

        if (factorNoche > 0.02) {
          b.grupoLlamas.visible = true;
          b.grupoLlamas.scale.set(
            factorNoche * (0.92 + onda * 0.5),
            factorNoche * (0.96 + onda * 1.2),
            factorNoche * (0.92 + onda * 0.5)
          );
          b.matLlamaExt.opacity = factorNoche * 0.78;
          b.matLlamaMed.opacity = factorNoche * 0.88;
          b.matLlamaInt.opacity = factorNoche * 0.96;
        } else {
          b.grupoLlamas.visible = false;
        }
      }

      // Luciérnagas flotando y parpadeando suavemente de noche
      luciernagas.puntos.visible = factorNoche > 0.02;
      if (luciernagas.puntos.visible) {
        luciernagas.material.opacity = factorNoche * 0.95;
        const posArr = luciernagas.attrPos.array;
        const colArr = luciernagas.attrCol.array;
        for (let i = 0; i < luciernagas.datos.length; i++) {
          const d = luciernagas.datos[i];
          const t = tiempoCiclo * d.vel + d.fase;
          posArr[i * 3] = d.baseX + Math.sin(t) * d.ampX;
          posArr[i * 3 + 1] = d.baseY + Math.sin(t * 1.37 + 0.8) * d.ampY;
          posArr[i * 3 + 2] = d.baseZ + Math.cos(t * 0.89) * d.ampZ;

          const brillo = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(tiempoCiclo * d.velParpadeo + d.fase), 1.6);
          if (d.tinteCalido) {
            colArr[i * 3] = 1.0 * brillo;
            colArr[i * 3 + 1] = 0.92 * brillo;
            colArr[i * 3 + 2] = 0.38 * brillo;
          } else {
            colArr[i * 3] = 0.74 * brillo;
            colArr[i * 3 + 1] = 1.0 * brillo;
            colArr[i * 3 + 2] = 0.42 * brillo;
          }
        }
        luciernagas.attrPos.needsUpdate = true;
        luciernagas.attrCol.needsUpdate = true;
      }
    }
  }

  function actualizarCicloDiaNoche(dt) {
    tiempoCiclo += dt;
    faseCiclo = (faseCiclo + dt / CONFIG.cicloDiaNoche.duracionCiclo) % 1;
    aplicarCicloDiaNoche();
  }

  function establecerEscenario(tipo) {
    const esColegio = tipo === 'colegio';
    const esExcursion = tipo === 'excursion';
    const esDeporte = !esColegio && !esExcursion;
    escenarioActual = esExcursion ? 'excursion' : esColegio ? 'colegio' : 'deporte';
    grupoDeporte.visible = esDeporte;
    grupoColegio.visible = esColegio;
    grupoDecoradoColegio.visible = esColegio;
    grupoExcursion.visible = esExcursion;
    grupoDecoradoExcursion.visible = esExcursion;
    grupoPlataformasExcursion.visible = esExcursion;
    colisionadoresActivos = esExcursion
      ? colisionadoresExcursion
      : esColegio
        ? colisionadoresColegio
        : colisionadoresDeporte;
    pelotasActivas = esExcursion
      ? pelotasExcursion
      : esColegio
        ? pelotasColegio
        : pelotasDeporte;
    plataformasActivas = esExcursion ? plataformasExcursion : [];

    configurarLucesNocturnasEscenario();
    aplicarCicloDiaNoche();
  }

  configurarLucesNocturnasEscenario();
  aplicarCicloDiaNoche();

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

  function actualizarExcursion(dt) {
    if (escenarioActual === 'excursion') {
      entornoMontana.actualizar(dt);
    }
  }

  function estaEnLago(x, z, y) {
    if (escenarioActual !== 'excursion') return false;
    const { zMin, zMax } = CONFIG.niveles.excursion.lago;
    if (z <= zMin || z >= zMax) return false;
    if (y > 0.12) return false;
    // Si está sobre el puente tibetano, una piedra de paso o una isla rocosa, está a salvo
    return obtenerAlturaPlataforma(x, z) === 0;
  }

  let tiempoPulsoChute = 0;

  function reiniciarPelotasDeporte() {
    for (const b of pelotasDeporte) {
      b.grupo.position.set(b.origenX, 0, b.origenZ);
      b.esfera.position.y = b.radio;
      b.sombra.scale.setScalar(1);
      b.vx = 0;
      b.vy = 0;
      b.vz = 0;
      b.altura = 0;
      b.chutado = false;
      b.enPorteria = false;
      b.avisoSuprimido = false;
    }
    anilloChute.visible = false;
  }

  function chutarBalonCercano(posJug, anguloJugador = Math.PI) {
    if (escenarioActual !== 'deporte') return { chutado: false };
    const cfgFutbol = CONFIG.niveles.deporte.futbol;
    let mejor = null;
    let mejorDist = cfgFutbol.distanciaChute;

    for (const b of pelotasDeporte) {
      if (b.enPorteria) continue;
      const dist = Math.hypot(b.grupo.position.x - posJug.x, b.grupo.position.z - posJug.z);
      if (dist <= mejorDist) {
        mejorDist = dist;
        mejor = b;
      }
    }

    if (!mejor) return { chutado: false };

    let dx = mejor.grupo.position.x - posJug.x;
    let dz = mejor.grupo.position.z - posJug.z;
    const len = Math.hypot(dx, dz);
    if (len > 0.001) {
      dx /= len;
      dz /= len;
    } else {
      dx = Math.sin(anguloJugador);
      dz = Math.cos(anguloJugador);
    }

    mejor.vx = dx * cfgFutbol.velocidadChute;
    mejor.vz = dz * cfgFutbol.velocidadChute;
    mejor.vy = cfgFutbol.impulsoVertical;
    mejor.chutado = true;
    mejor.avisoSuprimido = true;

    return { chutado: true, dirX: dx, dirZ: dz };
  }

  function actualizarBalonesDeporte(dt, posJug, onGol) {
    if (escenarioActual !== 'deporte') {
      anilloChute.visible = false;
      return false;
    }

    const cfgFutbol = CONFIG.niveles.deporte.futbol;
    const { mitadAncho, mitadLargo, porterias } = CONFIG.escenario;
    const mediaBoca = porterias.anchoBoca / 2;
    const maxProf = porterias.profundidad;
    const altPort = porterias.altura;
    const rPoste = porterias.radioPoste;

    tiempoPulsoChute += dt;

    // Resalta el balón más cercano dentro del alcance de disparo y decide si mostrar el aviso ENTER
    let cercano = null;
    let mejorDist = cfgFutbol.distanciaChute;
    let mostrarAviso = false;
    for (const b of pelotasDeporte) {
      if (b.enPorteria || !posJug) continue;
      const d = Math.hypot(b.grupo.position.x - posJug.x, b.grupo.position.z - posJug.z);
      // Cuando Foody se aleja del balón chutado, permite volver a mostrar la indicación al regresar
      if (b.avisoSuprimido && d > cfgFutbol.distanciaChute + 0.35) {
        b.avisoSuprimido = false;
      }
      if (d <= mejorDist) {
        mejorDist = d;
        cercano = b;
      }
    }
    if (cercano) {
      anilloChute.visible = true;
      anilloChute.position.set(cercano.grupo.position.x, 0.035, cercano.grupo.position.z);
      const esc = 0.94 + Math.sin(tiempoPulsoChute * 7.5) * 0.1;
      anilloChute.scale.setScalar(esc);
      anilloChute.material.opacity = 0.58 + Math.sin(tiempoPulsoChute * 7.5) * 0.28;
      mostrarAviso = !cercano.avisoSuprimido;
    } else {
      anilloChute.visible = false;
    }

    // Física, rebotes y detección de gol
    for (const b of pelotasDeporte) {
      const rapSq = b.vx * b.vx + b.vz * b.vz;
      if (rapSq < 0.0001 && b.altura <= 0 && Math.abs(b.vy) < 0.01) continue;

      const r = b.radio;
      b.grupo.position.x += b.vx * dt;
      b.grupo.position.z += b.vz * dt;

      b.vy -= cfgFutbol.gravedad * dt;
      b.altura += b.vy * dt;
      if (b.altura <= 0) {
        b.altura = 0;
        b.vy = Math.abs(b.vy) > 1.25 ? -b.vy * 0.48 : 0;
      }

      const enRed = Math.abs(b.grupo.position.x) > mitadAncho;
      const fric = Math.exp((enRed ? -4.8 : b.altura > 0.04 ? -0.35 : -1.8) * dt);
      b.vx *= fric;
      b.vz *= fric;

      // Rebote en las vallas norte y sur
      const limiteZ = mitadLargo - r;
      if (b.grupo.position.z < -limiteZ) {
        b.grupo.position.z = -limiteZ;
        b.vz = Math.abs(b.vz) * 0.62;
      } else if (b.grupo.position.z > limiteZ) {
        b.grupo.position.z = limiteZ;
        b.vz = -Math.abs(b.vz) * 0.62;
      }

      // Colisión contra los 4 postes verticales de ambas porterías
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const px = sx * mitadAncho;
          const pz = sz * mediaBoca;
          const dx = b.grupo.position.x - px;
          const dz = b.grupo.position.z - pz;
          const minD = r + rPoste;
          const dSq = dx * dx + dz * dz;
          if (dSq < minD * minD && dSq > 0.00001 && b.altura < altPort) {
            const d = Math.sqrt(dSq);
            const nx = dx / d;
            const nz = dz / d;
            b.grupo.position.x = px + nx * minD;
            b.grupo.position.z = pz + nz * minD;
            const vn = b.vx * nx + b.vz * nz;
            if (vn < 0) {
              b.vx -= 1.72 * vn * nx;
              b.vz -= 1.72 * vn * nz;
            }
          }
        }
      }

      // Comprobación de entrada en portería o rebote en vallas laterales (este / oeste)
      const dentroAnchoBoca = Math.abs(b.grupo.position.z) < mediaBoca - r * 0.6;
      const bajoLarguero = b.altura < altPort - r * 0.5;
      if (dentroAnchoBoca && bajoLarguero) {
        const limiteRedX = mitadAncho + maxProf - r;
        if (b.grupo.position.x < -limiteRedX) {
          b.grupo.position.x = -limiteRedX;
          b.vx = Math.abs(b.vx) * 0.25;
        } else if (b.grupo.position.x > limiteRedX) {
          b.grupo.position.x = limiteRedX;
          b.vx = -Math.abs(b.vx) * 0.25;
        }

        // Si ya entró en la portería, la red lateral la contiene
        if (Math.abs(b.grupo.position.x) > mitadAncho) {
          const limRedZ = mediaBoca - r;
          if (b.grupo.position.z < -limRedZ) {
            b.grupo.position.z = -limRedZ;
            b.vz = Math.abs(b.vz) * 0.3;
          } else if (b.grupo.position.z > limRedZ) {
            b.grupo.position.z = limRedZ;
            b.vz = -Math.abs(b.vz) * 0.3;
          }
        }

        if (b.chutado && !b.enPorteria && Math.abs(b.grupo.position.x) > mitadAncho + r * 0.45) {
          b.enPorteria = true;
          onGol?.();
        }
      } else {
        const limiteX = mitadAncho - r;
        if (b.grupo.position.x < -limiteX) {
          b.grupo.position.x = -limiteX;
          b.vx = Math.abs(b.vx) * 0.62;
        } else if (b.grupo.position.x > limiteX) {
          b.grupo.position.x = limiteX;
          b.vx = -Math.abs(b.vx) * 0.62;
        }
      }

      // Rotación y sombra realistas
      b.esfera.position.y = r + b.altura;
      b.esfera.rotation.z -= (b.vx * dt) / r;
      b.esfera.rotation.x += (b.vz * dt) / r;
      b.sombra.scale.setScalar(Math.max(0.45, 1 - b.altura * 0.25));

      if (Math.hypot(b.vx, b.vz) < 0.14 && b.altura === 0 && Math.abs(b.vy) < 0.05) {
        b.vx = 0;
        b.vz = 0;
        b.vy = 0;
      }
    }

    return mostrarAviso;
  }

  return {
    renderer,
    scene,
    camera,
    isSoftwareGl,
    texturaSombra,
    puerta,
    establecerEscenario,
    actualizarCicloDiaNoche,
    actualizarExcursion,
    estaEnLago,
    reiniciarPelotasDeporte,
    chutarBalonCercano,
    actualizarBalonesDeporte,
    obtenerAlturaPlataforma,
    obtenerAlturaSuelo,
    actualizarTamano,
    actualizarPuerta,
    resolverColisionesEstaticas,
  };
}
