import * as THREE from 'three';
import { CONFIG } from './config.js';

const _dirEntrada = new THREE.Vector3();
const _dirIzquierda = new THREE.Vector3(-Math.SQRT1_2, 0, -Math.SQRT1_2);
const _dirDerecha = new THREE.Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2);

function crearModeloJugador(texturaSombra) {
  const raiz = new THREE.Group();

  const matPiel = new THREE.MeshStandardMaterial({ color: 0xf4c39c, roughness: 0.7 });
  const matCamiseta = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.55 });
  const matFranja = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const matPantalon = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
  const matGorra = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 });
  const matZapato = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const matOjo = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });

  // Sombra de contacto en el suelo
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 1.3),
    new THREE.MeshBasicMaterial({
      map: texturaSombra,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    })
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = 0.02;
  raiz.add(sombra);

  // Cuerpo principal para animar ligero rebote al caminar
  const cuerpo = new THREE.Group();
  raiz.add(cuerpo);

  // Torso (camiseta deportiva + franja blanca)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.66, 0.34), matCamiseta);
  torso.position.y = 0.96;
  torso.castShadow = true;
  cuerpo.add(torso);

  const franja = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.36), matFranja);
  franja.position.y = 0.98;
  cuerpo.add(franja);

  // Cintura / pantalón corto
  const cadera = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.2, 0.32), matPantalon);
  cadera.position.y = 0.58;
  cadera.castShadow = true;
  cuerpo.add(cadera);

  // Cabeza y gorra deportiva (mira hacia +Z local)
  const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 14), matPiel);
  cabeza.position.y = 1.54;
  cabeza.castShadow = true;
  cuerpo.add(cabeza);

  const ojoIzq = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), matOjo);
  ojoIzq.position.set(-0.09, 1.56, 0.23);
  const ojoDer = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), matOjo);
  ojoDer.position.set(0.09, 1.56, 0.23);
  cuerpo.add(ojoIzq, ojoDer);

  const gorraCopa = new THREE.Mesh(
    new THREE.SphereGeometry(0.285, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
    matGorra
  );
  gorraCopa.position.y = 1.57;
  gorraCopa.castShadow = true;
  const visera = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.24), matGorra);
  visera.position.set(0, 1.63, 0.24);
  visera.rotation.x = 0.12;
  cuerpo.add(gorraCopa, visera);

  // Pivotes de brazos (en hombros)
  const crearBrazo = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.39, 1.24, 0);

    const manga = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.2), matCamiseta);
    manga.position.y = -0.1;
    manga.castShadow = true;

    const antebrazo = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.34, 0.15), matPiel);
    antebrazo.position.y = -0.35;
    antebrazo.castShadow = true;

    const munequera = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.08, 0.17), matGorra);
    munequera.position.y = -0.44;

    pivote.add(manga, antebrazo, munequera);
    return pivote;
  };

  const brazoIzq = crearBrazo(-1);
  const brazoDer = crearBrazo(1);
  cuerpo.add(brazoIzq, brazoDer);

  // Pivotes de piernas (en cadera)
  const crearPierna = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.15, 0.52, 0);

    const muslo = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 0.22), matPantalon);
    muslo.position.y = -0.11;
    muslo.castShadow = true;

    const pantorrilla = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), matPiel);
    pantorrilla.position.y = -0.31;
    pantorrilla.castShadow = true;

    const zapatilla = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.27), matZapato);
    zapatilla.position.set(0, -0.46, 0.04);
    zapatilla.castShadow = true;

    pivote.add(muslo, pantorrilla, zapatilla);
    return pivote;
  };

  const piernaIzq = crearPierna(-1);
  const piernaDer = crearPierna(1);
  cuerpo.add(piernaIzq, piernaDer);

  return {
    raiz,
    cuerpo,
    brazoIzq,
    brazoDer,
    piernaIzq,
    piernaDer,
    materialesDestello: [matCamiseta, matPiel, matGorra],
  };
}

export function crearJugador(scene, texturaSombra) {
  const modelo = crearModeloJugador(texturaSombra);
  scene.add(modelo.raiz);

  const estado = {
    vida: CONFIG.jugador.vidaInicial,
    vidaMaxima: CONFIG.jugador.vidaMaxima,
    radio: CONFIG.jugador.radioColision,
    posicion: modelo.raiz.position,
    anguloObjetivo: Math.PI,
    faseCaminar: 0,
    tiempoInvulnerableAlimento: 0,
    tiempoDestelloDano: 0,
  };

  function reiniciar() {
    estado.vida = CONFIG.jugador.vidaInicial;
    estado.posicion.set(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);
    estado.anguloObjetivo = Math.PI;
    modelo.raiz.rotation.y = Math.PI;
    estado.faseCaminar = 0;
    estado.tiempoInvulnerableAlimento = 0;
    estado.tiempoDestelloDano = 0;
    modelo.cuerpo.position.y = 0;
    modelo.brazoIzq.rotation.x = 0;
    modelo.brazoDer.rotation.x = 0;
    modelo.piernaIzq.rotation.x = 0;
    modelo.piernaDer.rotation.x = 0;
    for (const mat of modelo.materialesDestello) {
      mat.emissive.setHex(0x000000);
    }
  }

  reiniciar();

  function recibirDano(cantidad) {
    if (estado.vida <= 0) return 0;
    const previa = estado.vida;
    estado.vida = Math.max(0, estado.vida - cantidad);
    estado.tiempoDestelloDano = 0.22;
    return previa - estado.vida;
  }

  function curar(cantidad) {
    if (estado.vida <= 0) return 0;
    const previa = estado.vida;
    estado.vida = Math.min(estado.vidaMaxima, estado.vida + cantidad);
    return estado.vida - previa;
  }

  function actualizar(dt, entradas, resolverColisiones) {
    if (estado.tiempoInvulnerableAlimento > 0) {
      estado.tiempoInvulnerableAlimento = Math.max(0, estado.tiempoInvulnerableAlimento - dt);
    }

    // Destello rojo breve al recibir daño
    if (estado.tiempoDestelloDano > 0) {
      estado.tiempoDestelloDano = Math.max(0, estado.tiempoDestelloDano - dt);
      const intensidad = estado.tiempoDestelloDano / 0.22;
      for (const mat of modelo.materialesDestello) {
        mat.emissive.setRGB(0.8 * intensidad, 0.08 * intensidad, 0.08 * intensidad);
      }
    } else {
      for (const mat of modelo.materialesDestello) {
        mat.emissive.setHex(0x000000);
      }
    }

    // Vector de movimiento alineado con la vista isométrica
    _dirEntrada.set(0, 0, 0);
    if (entradas.arriba) _dirEntrada.add(_dirIzquierda);
    if (entradas.abajo) _dirEntrada.sub(_dirIzquierda);
    if (entradas.derecha) _dirEntrada.add(_dirDerecha);
    if (entradas.izquierda) _dirEntrada.sub(_dirDerecha);

    const enMovimiento = _dirEntrada.lengthSq() > 0.001;
    if (enMovimiento) {
      _dirEntrada.normalize();
      estado.posicion.x += _dirEntrada.x * CONFIG.jugador.velocidad * dt;
      estado.posicion.z += _dirEntrada.z * CONFIG.jugador.velocidad * dt;
      estado.anguloObjetivo = Math.atan2(_dirEntrada.x, _dirEntrada.z);

      resolverColisiones(estado.posicion, estado.radio);

      // Balanceo de brazos y piernas al andar
      estado.faseCaminar += dt * 13.5;
      const balanceo = Math.sin(estado.faseCaminar) * 0.72;
      modelo.piernaIzq.rotation.x = balanceo;
      modelo.piernaDer.rotation.x = -balanceo;
      modelo.brazoIzq.rotation.x = -balanceo * 0.85;
      modelo.brazoDer.rotation.x = balanceo * 0.85;
      modelo.cuerpo.position.y = Math.abs(Math.sin(estado.faseCaminar)) * 0.06;
    } else {
      resolverColisiones(estado.posicion, estado.radio);
      modelo.piernaIzq.rotation.x = THREE.MathUtils.damp(modelo.piernaIzq.rotation.x, 0, 14, dt);
      modelo.piernaDer.rotation.x = THREE.MathUtils.damp(modelo.piernaDer.rotation.x, 0, 14, dt);
      modelo.brazoIzq.rotation.x = THREE.MathUtils.damp(modelo.brazoIzq.rotation.x, 0, 14, dt);
      modelo.brazoDer.rotation.x = THREE.MathUtils.damp(modelo.brazoDer.rotation.x, 0, 14, dt);
      modelo.cuerpo.position.y = THREE.MathUtils.damp(modelo.cuerpo.position.y, 0, 14, dt);
    }

    // Giro suave hacia la dirección de avance
    let diff = estado.anguloObjetivo - modelo.raiz.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    modelo.raiz.rotation.y += diff * (1 - Math.exp(-14 * dt));
  }

  return {
    estado,
    modelo,
    reiniciar,
    recibirDano,
    curar,
    actualizar,
  };
}
