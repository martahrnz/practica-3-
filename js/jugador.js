import * as THREE from 'three';
import { CONFIG } from './config.js';

const _dirEntrada = new THREE.Vector3();
const _dirIzquierda = new THREE.Vector3(-Math.SQRT1_2, 0, -Math.SQRT1_2);
const _dirDerecha = new THREE.Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2);

function crearModeloJugador(texturaSombra) {
  const raiz = new THREE.Group();

  const matPiel = new THREE.MeshStandardMaterial({ color: 0xf7c5a6, roughness: 0.56 });
  const matRubor = new THREE.MeshStandardMaterial({ color: 0xf19c8e, roughness: 0.62 });
  const matPelo = new THREE.MeshStandardMaterial({ color: 0xe2ae52, roughness: 0.65 });
  const matCeja = new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.6 });
  const matEsclera = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22 });
  const matIris = new THREE.MeshStandardMaterial({ color: 0x1e8a35, roughness: 0.25 });
  const matPupila = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 });
  const matBoca = new THREE.MeshStandardMaterial({ color: 0xc97366, roughness: 0.5 });

  const matCamiseta = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.72 });
  const matBlanco = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42 });
  const matPantalon = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const matAcento = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
  const matOro = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.35 });
  const matSuela = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });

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

  // Pelvis / pantalón corto deportivo
  const cadera = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.22, 16), matPantalon);
  cadera.scale.set(1.06, 1, 0.92);
  cadera.position.y = 0.49;
  cadera.castShadow = true;
  cuerpo.add(cadera);

  const cinturaElastica = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.055, 16), matBlanco);
  cinturaElastica.scale.set(1.06, 1, 0.92);
  cinturaElastica.position.y = 0.59;
  cuerpo.add(cinturaElastica);

  // Torso rechoncho con camiseta deportiva y franjas atléticas
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.32, 0.42, 16), matCamiseta);
  torso.scale.set(1.08, 1, 0.94);
  torso.position.y = 0.76;
  torso.castShadow = true;
  cuerpo.add(torso);

  const franjaPecho = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.31, 0.09, 16), matBlanco);
  franjaPecho.scale.set(1.09, 1, 0.95);
  franjaPecho.position.y = 0.75;
  cuerpo.add(franjaPecho);

  const detalleRojo = new THREE.Mesh(new THREE.CylinderGeometry(0.298, 0.305, 0.03, 16), matAcento);
  detalleRojo.scale.set(1.095, 1, 0.955);
  detalleRojo.position.y = 0.705;
  cuerpo.add(detalleRojo);

  const cuelloCamiseta = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.036, 8, 18), matBlanco);
  cuelloCamiseta.rotation.x = Math.PI / 2 + 0.12;
  cuelloCamiseta.position.set(0, 0.95, 0.02);
  cuerpo.add(cuelloCamiseta);

  // Emblema deportivo en el pecho
  const emblema = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 12), matOro);
  emblema.rotation.x = Math.PI / 2;
  emblema.position.set(0.12, 0.84, 0.27);
  cuerpo.add(emblema);

  // Cuello corto de bebé
  const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.1, 12), matPiel);
  cuello.position.y = 0.98;
  cuerpo.add(cuello);

  // Cabeza grande y expresiva del personaje referente (mira hacia +Z local)
  const cabezaGrupo = new THREE.Group();
  cabezaGrupo.position.y = 1.36;
  cuerpo.add(cabezaGrupo);

  const craneo = new THREE.Mesh(new THREE.SphereGeometry(0.41, 24, 20), matPiel);
  craneo.scale.set(1.06, 0.96, 0.98);
  craneo.castShadow = true;
  cabezaGrupo.add(craneo);

  // Mejillas sonrosadas
  for (const lado of [-1, 1]) {
    const mejilla = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), matRubor);
    mejilla.scale.set(1.1, 0.85, 0.55);
    mejilla.position.set(lado * 0.21, -0.1, 0.295);
    cabezaGrupo.add(mejilla);

    const oreja = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), matPiel);
    oreja.scale.set(0.55, 1.0, 0.72);
    oreja.position.set(lado * 0.43, -0.02, -0.02);
    cabezaGrupo.add(oreja);
  }

  // Cabello rubio lateral/posterior + característico mechón rizado en la frente
  const casquetePelo = new THREE.Mesh(
    new THREE.SphereGeometry(0.422, 22, 16, 0, Math.PI * 2, 0.18, Math.PI * 0.56),
    matPelo
  );
  casquetePelo.scale.set(1.06, 0.96, 0.98);
  casquetePelo.rotation.x = -0.34;
  casquetePelo.position.set(0, 0.03, -0.04);
  casquetePelo.castShadow = true;
  cabezaGrupo.add(casquetePelo);

  for (const lado of [-1, 1]) {
    const patilla = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), matPelo);
    patilla.scale.set(0.48, 1.25, 0.85);
    patilla.position.set(lado * 0.39, 0.1, -0.04);
    cabezaGrupo.add(patilla);
  }

  const curvaMechon = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.16, 0.355, 0.14),
    new THREE.Vector3(-0.08, 0.335, 0.23),
    new THREE.Vector3(0.0, 0.275, 0.31),
    new THREE.Vector3(0.08, 0.235, 0.33),
  ]);
  const mechon = new THREE.Mesh(new THREE.TubeGeometry(curvaMechon, 12, 0.038, 8, false), matPelo);
  cabezaGrupo.add(mechon);

  const puntaMechon = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.085, 8), matPelo);
  puntaMechon.position.set(0.105, 0.228, 0.332);
  puntaMechon.rotation.z = -1.35;
  puntaMechon.rotation.y = 0.25;
  cabezaGrupo.add(puntaMechon);

  // Ojos verdes expresivos con párpados confiados
  for (const lado of [-1, 1]) {
    const ojoGrupo = new THREE.Group();
    ojoGrupo.position.set(lado * 0.148, -0.02, 0.348);
    ojoGrupo.rotation.y = lado * 0.16;
    cabezaGrupo.add(ojoGrupo);

    const esclerotica = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), matEsclera);
    esclerotica.scale.set(1.15, 0.88, 0.52);
    ojoGrupo.add(esclerotica);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), matIris);
    iris.scale.set(1, 1, 0.42);
    iris.position.set(-lado * 0.008, -0.006, 0.034);
    ojoGrupo.add(iris);

    const pupila = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), matPupila);
    pupila.scale.set(1, 1, 0.42);
    pupila.position.set(-lado * 0.008, -0.006, 0.046);
    ojoGrupo.add(pupila);

    const brillo = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 6), matEsclera);
    brillo.position.set(-lado * 0.022, 0.014, 0.056);
    ojoGrupo.add(brillo);

    const parpado = new THREE.Mesh(
      new THREE.SphereGeometry(0.098, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45),
      matPiel
    );
    parpado.scale.set(1.18, 0.92, 0.58);
    parpado.rotation.x = 0.12;
    parpado.rotation.z = lado * -0.08;
    ojoGrupo.add(parpado);

    const pestana = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.016, 0.03), matCeja);
    pestana.position.set(0, 0.008, 0.048);
    pestana.rotation.z = lado * -0.08;
    ojoGrupo.add(pestana);
  }

  // Cejas asimétricas características
  const cejaIzq = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.11, 4, 8), matCeja);
  cejaIzq.position.set(-0.155, 0.135, 0.356);
  cejaIzq.rotation.z = Math.PI / 2 - 0.18;
  cejaIzq.rotation.y = -0.18;

  const cejaDer = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.11, 4, 8), matCeja);
  cejaDer.position.set(0.155, 0.105, 0.366);
  cejaDer.rotation.z = Math.PI / 2 + 0.16;
  cejaDer.rotation.y = 0.18;
  cabezaGrupo.add(cejaIzq, cejaDer);

  // Naricita redondeada y media sonrisa confiada
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), matRubor);
  nariz.scale.set(1.15, 0.85, 1.0);
  nariz.position.set(0, -0.088, 0.405);
  cabezaGrupo.add(nariz);

  const sonrisa = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.015, 8, 14, Math.PI * 0.56),
    matBoca
  );
  sonrisa.position.set(0.01, -0.145, 0.368);
  sonrisa.rotation.x = 0.45;
  sonrisa.rotation.z = Math.PI + 0.62;
  cabezaGrupo.add(sonrisa);

  // Pivotes de brazos deportivos cortos (en hombros)
  const crearBrazo = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.36, 0.85, 0);

    const manga = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.16, 12), matCamiseta);
    manga.position.y = -0.07;
    manga.castShadow = true;

    const ribeteManga = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.032, 12), matBlanco);
    ribeteManga.position.y = -0.145;

    const antebrazo = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.072, 0.16, 10), matPiel);
    antebrazo.position.y = -0.22;
    antebrazo.castShadow = true;

    const munequera = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.06, 12), matBlanco);
    munequera.position.y = -0.29;

    const bandaMunequera = new THREE.Mesh(new THREE.CylinderGeometry(0.089, 0.089, 0.018, 12), matAcento);
    bandaMunequera.position.y = -0.29;

    const mano = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 10), matPiel);
    mano.position.y = -0.36;
    mano.castShadow = true;

    pivote.add(manga, ribeteManga, antebrazo, munequera, bandaMunequera, mano);
    return pivote;
  };

  const brazoIzq = crearBrazo(-1);
  const brazoDer = crearBrazo(1);
  cuerpo.add(brazoIzq, brazoDer);

  // Pivotes de piernas cortas con calcetas y zapatillas deportivas (suela en y = 0)
  const crearPierna = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.16, 0.44, 0);

    const pernera = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.16, 12), matPantalon);
    pernera.position.y = -0.07;
    pernera.castShadow = true;

    const franjaLateral = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.15, 0.07), matBlanco);
    franjaLateral.position.set(lado * 0.132, -0.07, 0);

    const pantorrilla = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.078, 0.12, 10), matPiel);
    pantorrilla.position.y = -0.19;
    pantorrilla.castShadow = true;

    const calcetin = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.082, 0.12, 10), matBlanco);
    calcetin.position.y = -0.29;

    const rayaCalcetin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.022, 10), matCamiseta);
    rayaCalcetin.position.y = -0.25;

    const zapatilla = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.25), matBlanco);
    zapatilla.position.set(0, -0.37, 0.035);
    zapatilla.castShadow = true;

    const puntera = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), matBlanco);
    puntera.scale.set(1, 0.56, 0.9);
    puntera.position.set(0, -0.37, 0.145);

    const detalleZapatilla = new THREE.Mesh(new THREE.BoxGeometry(0.198, 0.036, 0.14), matCamiseta);
    detalleZapatilla.position.set(0, -0.365, 0.02);

    const suela = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.04, 0.29), matSuela);
    suela.position.set(0, -0.42, 0.045);
    suela.castShadow = true;

    pivote.add(
      pernera,
      franjaLateral,
      pantorrilla,
      calcetin,
      rayaCalcetin,
      zapatilla,
      puntera,
      detalleZapatilla,
      suela
    );
    return pivote;
  };

  const piernaIzq = crearPierna(-1);
  const piernaDer = crearPierna(1);
  cuerpo.add(piernaIzq, piernaDer);

  return {
    raiz,
    sombra,
    cuerpo,
    brazoIzq,
    brazoDer,
    piernaIzq,
    piernaDer,
    materialesDestello: [matCamiseta, matPiel, matPelo, matPantalon],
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
    velocidadY: 0,
    enSuelo: true,
    anguloObjetivo: Math.PI,
    faseCaminar: 0,
    tiempoInvulnerableAlimento: 0,
    tiempoDestelloDano: 0,
    tiempoChute: 0,
  };

  function reiniciar(vidaInicial = CONFIG.jugador.vidaInicial) {
    estado.vida = Math.min(estado.vidaMaxima, Math.max(0, vidaInicial));
    estado.posicion.set(CONFIG.jugador.inicioX, 0, CONFIG.jugador.inicioZ);
    estado.velocidadY = 0;
    estado.enSuelo = true;
    estado.anguloObjetivo = Math.PI;
    modelo.raiz.rotation.y = Math.PI;
    estado.faseCaminar = 0;
    estado.tiempoInvulnerableAlimento = 0;
    estado.tiempoDestelloDano = 0;
    estado.tiempoChute = 0;
    modelo.sombra.position.y = 0.02;
    modelo.sombra.scale.setScalar(1);
    modelo.cuerpo.position.y = 0;
    modelo.cuerpo.rotation.x = 0;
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

  function saltar() {
    if (estado.enSuelo && estado.vida > 0) {
      estado.velocidadY = CONFIG.jugador.velocidadSalto;
      estado.enSuelo = false;
    }
  }

  function chutar(dirX, dirZ) {
    if (estado.vida <= 0) return;
    estado.tiempoChute = 0.34;
    if (Math.hypot(dirX, dirZ) > 0.001) {
      estado.anguloObjetivo = Math.atan2(dirX, dirZ);
    }
  }

  function actualizar(dt, entradas, resolverColisiones, obtenerAlturaSuelo = null) {
    if (estado.tiempoInvulnerableAlimento > 0) {
      estado.tiempoInvulnerableAlimento = Math.max(0, estado.tiempoInvulnerableAlimento - dt);
    }
    if (estado.tiempoChute > 0) {
      estado.tiempoChute = Math.max(0, estado.tiempoChute - dt);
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
    } else {
      resolverColisiones(estado.posicion, estado.radio);
    }

    // Física vertical (salto y aterrizaje sobre suelo o plataformas)
    if (obtenerAlturaSuelo || !estado.enSuelo || estado.posicion.y > 0) {
      const sueloY = obtenerAlturaSuelo
        ? obtenerAlturaSuelo(estado.posicion.x, estado.posicion.z, estado.posicion.y)
        : 0;
      estado.velocidadY -= CONFIG.jugador.gravedad * dt;
      estado.posicion.y += estado.velocidadY * dt;
      if (estado.posicion.y <= sueloY) {
        estado.posicion.y = sueloY;
        estado.velocidadY = 0;
        estado.enSuelo = true;
      } else {
        estado.enSuelo = false;
      }
      const alturaRelativa = Math.max(0, estado.posicion.y - sueloY);
      modelo.sombra.position.y = 0.02 + sueloY - estado.posicion.y;
      modelo.sombra.scale.setScalar(Math.max(0.55, 1 - alturaRelativa * 0.18));
    }

    if (!estado.enSuelo) {
      modelo.piernaIzq.rotation.x = THREE.MathUtils.damp(modelo.piernaIzq.rotation.x, 0.35, 14, dt);
      modelo.piernaDer.rotation.x = THREE.MathUtils.damp(modelo.piernaDer.rotation.x, -0.25, 14, dt);
      modelo.brazoIzq.rotation.x = THREE.MathUtils.damp(modelo.brazoIzq.rotation.x, -0.55, 14, dt);
      modelo.brazoDer.rotation.x = THREE.MathUtils.damp(modelo.brazoDer.rotation.x, -0.55, 14, dt);
      modelo.cuerpo.position.y = THREE.MathUtils.damp(modelo.cuerpo.position.y, 0, 14, dt);
    } else if (enMovimiento) {
      // Balanceo de brazos y piernas al andar
      estado.faseCaminar += dt * 13.5;
      const balanceo = Math.sin(estado.faseCaminar) * 0.72;
      modelo.piernaIzq.rotation.x = balanceo;
      modelo.piernaDer.rotation.x = -balanceo;
      modelo.brazoIzq.rotation.x = -balanceo * 0.85;
      modelo.brazoDer.rotation.x = balanceo * 0.85;
      modelo.cuerpo.position.y = Math.abs(Math.sin(estado.faseCaminar)) * 0.06;
    } else {
      modelo.piernaIzq.rotation.x = THREE.MathUtils.damp(modelo.piernaIzq.rotation.x, 0, 14, dt);
      modelo.piernaDer.rotation.x = THREE.MathUtils.damp(modelo.piernaDer.rotation.x, 0, 14, dt);
      modelo.brazoIzq.rotation.x = THREE.MathUtils.damp(modelo.brazoIzq.rotation.x, 0, 14, dt);
      modelo.brazoDer.rotation.x = THREE.MathUtils.damp(modelo.brazoDer.rotation.x, 0, 14, dt);
      modelo.cuerpo.position.y = THREE.MathUtils.damp(modelo.cuerpo.position.y, 0, 14, dt);
    }

    // Animación breve de patada al chutar el balón en Día del Deporte
    if (estado.tiempoChute > 0) {
      const p = 1 - estado.tiempoChute / 0.34; // 0 -> 1
      let anguloPierna = 0;
      if (p < 0.28) {
        anguloPierna = THREE.MathUtils.lerp(0, 0.55, p / 0.28); // Arma la pierna hacia atrás
      } else if (p < 0.58) {
        anguloPierna = THREE.MathUtils.lerp(0.55, -1.18, (p - 0.28) / 0.3); // Golpea hacia delante (+Z)
      } else {
        anguloPierna = THREE.MathUtils.lerp(-1.18, 0, (p - 0.58) / 0.42);
      }
      modelo.piernaDer.rotation.x = anguloPierna;
      modelo.brazoIzq.rotation.x = -anguloPierna * 0.48;
      modelo.cuerpo.rotation.x = anguloPierna * 0.1;
    } else {
      modelo.cuerpo.rotation.x = THREE.MathUtils.damp(modelo.cuerpo.rotation.x, 0, 14, dt);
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
    saltar,
    chutar,
    actualizar,
  };
}
