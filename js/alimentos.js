import * as THREE from 'three';
import { CONFIG } from './config.js';

function crearMallaAlimento(tipo, texturaSombra) {
  const grupo = new THREE.Group();
  const cuerpo = new THREE.Group();
  grupo.add(cuerpo);

  if (tipo === 'agua') {
    const matBotella = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.18,
      metalness: 0.1,
      transparent: true,
      opacity: 0.88,
    });
    const matTapon = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });
    const matEtiqueta = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.48, 14), matBotella);
    base.position.y = 0.26;
    base.castShadow = true;
    const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.14, 14), matBotella);
    cuello.position.y = 0.57;
    const tapon = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.09, 12), matTapon);
    tapon.position.y = 0.68;
    const etiqueta = new THREE.Mesh(new THREE.CylinderGeometry(0.198, 0.198, 0.16, 14), matEtiqueta);
    etiqueta.position.y = 0.26;

    cuerpo.add(base, cuello, tapon, etiqueta);
  } else if (tipo === 'pollo') {
    const matCarne = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.52 });
    const matHueso = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 });

    const muslo = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), matCarne);
    muslo.scale.set(1.3, 0.9, 0.95);
    muslo.position.set(-0.08, 0.28, 0);
    muslo.castShadow = true;

    const hueso = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.34, 10), matHueso);
    hueso.rotation.z = Math.PI / 2;
    hueso.position.set(0.22, 0.28, 0);

    const remate = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), matHueso);
    remate.position.set(0.38, 0.28, 0);

    cuerpo.add(muslo, hueso, remate);
  } else if (tipo === 'refresco') {
    const matLata = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.28, metalness: 0.45 });
    const matBorde = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
    const matBanda = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });

    const lata = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.5, 16), matLata);
    lata.position.y = 0.28;
    lata.castShadow = true;
    const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.05, 16), matBorde);
    tapa.position.y = 0.54;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.04, 16), matBorde);
    base.position.y = 0.04;
    const banda = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.12, 16), matBanda);
    banda.position.y = 0.29;
    banda.rotation.z = 0.15;

    cuerpo.add(lata, tapa, base, banda);
  } else if (tipo === 'pan') {
    const matCorteza = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.72 });
    const matMarca = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.65 });

    const barra = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.38, 6, 12), matCorteza);
    barra.rotation.z = Math.PI / 2;
    barra.position.y = 0.24;
    barra.castShadow = true;
    cuerpo.add(barra);

    for (let i = -1; i <= 1; i++) {
      const corte = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.24), matMarca);
      corte.position.set(i * 0.14, 0.39, 0);
      corte.rotation.y = 0.35;
      cuerpo.add(corte);
    }
  } else if (tipo === 'chocolate') {
    const matChoco = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.48 });
    const matEnvoltorio = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
    const matFoil = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.75 });

    const tableta = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.58), matChoco);
    tableta.position.y = 0.22;
    tableta.castShadow = true;
    const papel = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.18, 0.28), matEnvoltorio);
    papel.position.set(0, 0.22, 0.16);
    const bordeFoil = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.175, 0.06), matFoil);
    bordeFoil.position.set(0, 0.22, 0.01);

    cuerpo.add(tableta, papel, bordeFoil);
  } else if (tipo === 'yogur') {
    const matVaso = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const matTapa = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.35, metalness: 0.2 });
    const matBanda = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 });

    const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.18, 0.42, 16), matVaso);
    vaso.position.y = 0.24;
    vaso.castShadow = true;
    const banda = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.205, 0.15, 16), matBanda);
    banda.position.y = 0.25;
    const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.04, 16), matTapa);
    tapa.position.y = 0.46;

    cuerpo.add(vaso, banda, tapa);
  } else if (tipo === 'hamburguesa') {
    const matPan = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
    const matCarne = new THREE.MeshStandardMaterial({ color: 0x5c2c16, roughness: 0.75 });
    const matQueso = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    const matLechuga = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6 });
    const matTomate = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
    const matSesamo = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.5 });

    const panInferior = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.27, 0.11, 16), matPan);
    panInferior.position.y = 0.12;
    panInferior.castShadow = true;

    const carne = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16), matCarne);
    carne.position.y = 0.22;
    carne.castShadow = true;

    const queso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.46), matQueso);
    queso.position.y = 0.28;
    queso.rotation.y = 0.45;

    const lechuga = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.04, 14), matLechuga);
    lechuga.position.y = 0.32;

    const tomate = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 14), matTomate);
    tomate.position.y = 0.36;

    const panSuperior = new THREE.Mesh(
      new THREE.SphereGeometry(0.29, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      matPan
    );
    panSuperior.position.y = 0.38;
    panSuperior.castShadow = true;

    cuerpo.add(panInferior, carne, queso, lechuga, tomate, panSuperior);

    const semillas = [
      [0.09, 0.62, 0.07],
      [-0.1, 0.61, 0.08],
      [0.02, 0.64, -0.1],
      [-0.08, 0.6, -0.07],
    ];
    for (const [sx, sy, sz] of semillas) {
      const grano = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), matSesamo);
      grano.position.set(sx, sy, sz);
      cuerpo.add(grano);
    }
  }

  const esPeligro = tipo === 'chocolate' || tipo === 'yogur' || tipo === 'hamburguesa';

  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 1.1),
    new THREE.MeshBasicMaterial({
      map: texturaSombra,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    })
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = 0.02;
  grupo.add(sombra);

  const anillo = new THREE.Mesh(
    new THREE.RingGeometry(0.36, 0.48, 22),
    new THREE.MeshBasicMaterial({
      color: esPeligro ? 0xef4444 : 0x22c55e,
      transparent: true,
      opacity: esPeligro ? 0.72 : 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  anillo.rotation.x = -Math.PI / 2;
  anillo.position.y = 0.03;
  grupo.add(anillo);

  return { grupo, cuerpo, sombra, anillo };
}

export function crearSistemaAlimentos(scene, texturaSombra) {
  const recolectables = [];
  const peligros = [];
  const hamburguesas = [];
  const refrescos = [];
  const extrasBarra = [];

  const recolectados = {
    agua: 0,
    pollo: 0,
    refresco: 0,
    pan: 0,
  };

  let excesosRefresco = 0;
  let excesosConsumoBarra = 0;
  let temporizadorCaida = 1.2;
  let temporizadorHamburguesa = CONFIG.alimentos.hamburguesas.primerRetraso;
  let hamburguesasLanzadas = 0;
  let temporizadorRefresco = CONFIG.alimentos.refrescos.primerRetraso;
  let refrescosLanzados = 0;
  let temporizadorExtra = CONFIG.alimentos.consumoBarra.extrasPrimerRetraso;
  let extrasLanzados = 0;
  let tiempoTotal = 0;

  function limpiarLista(lista) {
    for (const item of lista) {
      scene.remove(item.malla.grupo);
    }
    lista.length = 0;
  }

  function reiniciar() {
    limpiarLista(recolectables);
    limpiarLista(peligros);
    limpiarLista(hamburguesas);
    limpiarLista(refrescos);
    limpiarLista(extrasBarra);

    for (const clave of Object.keys(recolectados)) {
      recolectados[clave] = 0;
    }
    excesosRefresco = 0;
    excesosConsumoBarra = 0;
    temporizadorCaida = 1.2;
    temporizadorHamburguesa = CONFIG.alimentos.hamburguesas.primerRetraso;
    hamburguesasLanzadas = 0;
    temporizadorRefresco = CONFIG.alimentos.refrescos.primerRetraso;
    refrescosLanzados = 0;
    temporizadorExtra = CONFIG.alimentos.consumoBarra.extrasPrimerRetraso;
    extrasLanzados = 0;

    for (const def of CONFIG.alimentos.aparicionesIniciales) {
      const malla = crearMallaAlimento(def.tipo, texturaSombra);
      malla.grupo.position.set(def.x, 0, def.z);
      scene.add(malla.grupo);
      recolectables.push({
        tipo: def.tipo,
        x: def.x,
        z: def.z,
        radio: CONFIG.alimentos.radioRecoleccion,
        activo: true,
        malla,
      });
    }
  }

  reiniciar();

  function generarPeligroDesdeCielo(jugadorPos) {
    if (peligros.length >= CONFIG.alimentos.maxPeligrosActivos) return;
    const tipos = CONFIG.alimentos.tiposPeligro;
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];

    // Elige una posición dentro del campo, cerca de la zona del jugador pero sin caer encima instantáneamente
    let x = 0;
    let z = 0;
    for (let intento = 0; intento < 8; intento++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 2.4 + Math.random() * 7.5;
      x = THREE.MathUtils.clamp(
        jugadorPos.x + Math.cos(ang) * dist,
        -CONFIG.escenario.mitadAncho + 2.2,
        CONFIG.escenario.mitadAncho - 2.2
      );
      z = THREE.MathUtils.clamp(
        jugadorPos.z + Math.sin(ang) * dist,
        -CONFIG.escenario.mitadLargo + 2.2,
        CONFIG.escenario.mitadLargo - 2.2
      );
      if (Math.hypot(x - jugadorPos.x, z - jugadorPos.z) > 1.8) break;
    }

    const malla = crearMallaAlimento(tipo, texturaSombra);
    malla.grupo.position.set(x, 0, z);
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    peligros.push({
      tipo,
      x,
      z,
      altura: CONFIG.alimentos.alturaCaidaInicial,
      enSuelo: false,
      tiempoEnSuelo: 0,
      radio: CONFIG.alimentos.radioPeligro,
      malla,
    });
  }

  function generarHamburguesaDesdeCielo(jugadorPos) {
    const cfgHamb = CONFIG.alimentos.hamburguesas;
    let x = 0;
    let z = 0;
    for (let intento = 0; intento < 8; intento++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 2.4 + Math.random() * 7.5;
      x = THREE.MathUtils.clamp(
        jugadorPos.x + Math.cos(ang) * dist,
        -CONFIG.escenario.mitadAncho + 2.2,
        CONFIG.escenario.mitadAncho - 2.2
      );
      z = THREE.MathUtils.clamp(
        jugadorPos.z + Math.sin(ang) * dist,
        -CONFIG.escenario.mitadLargo + 2.2,
        CONFIG.escenario.mitadLargo - 2.2
      );
      if (Math.hypot(x - jugadorPos.x, z - jugadorPos.z) > 1.8) break;
    }

    const malla = crearMallaAlimento('hamburguesa', texturaSombra);
    malla.grupo.position.set(x, 0, z);
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    hamburguesas.push({
      x,
      z,
      altura: CONFIG.alimentos.alturaCaidaInicial,
      enSuelo: false,
      usada: false,
      radio: cfgHamb.radio,
      malla,
    });
  }

  function generarRefrescoDesdeCielo(jugadorPos) {
    const cfgRef = CONFIG.alimentos.refrescos;
    let x = 0;
    let z = 0;
    for (let intento = 0; intento < 8; intento++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 2.4 + Math.random() * 7.5;
      x = THREE.MathUtils.clamp(
        jugadorPos.x + Math.cos(ang) * dist,
        -CONFIG.escenario.mitadAncho + 2.2,
        CONFIG.escenario.mitadAncho - 2.2
      );
      z = THREE.MathUtils.clamp(
        jugadorPos.z + Math.sin(ang) * dist,
        -CONFIG.escenario.mitadLargo + 2.2,
        CONFIG.escenario.mitadLargo - 2.2
      );
      if (Math.hypot(x - jugadorPos.x, z - jugadorPos.z) > 1.8) break;
    }

    const malla = crearMallaAlimento('refresco', texturaSombra);
    malla.grupo.position.set(x, 0, z);
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    refrescos.push({
      x,
      z,
      altura: CONFIG.alimentos.alturaCaidaInicial,
      enSuelo: false,
      usado: false,
      radio: cfgRef.radio,
      malla,
    });
  }

  function generarExtraBarraDesdeCielo(tipo, jugadorPos) {
    let x = 0;
    let z = 0;
    for (let intento = 0; intento < 8; intento++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 2.4 + Math.random() * 7.5;
      x = THREE.MathUtils.clamp(
        jugadorPos.x + Math.cos(ang) * dist,
        -CONFIG.escenario.mitadAncho + 2.2,
        CONFIG.escenario.mitadAncho - 2.2
      );
      z = THREE.MathUtils.clamp(
        jugadorPos.z + Math.sin(ang) * dist,
        -CONFIG.escenario.mitadLargo + 2.2,
        CONFIG.escenario.mitadLargo - 2.2
      );
      if (Math.hypot(x - jugadorPos.x, z - jugadorPos.z) > 1.8) break;
    }

    const malla = crearMallaAlimento(tipo, texturaSombra);
    malla.grupo.position.set(x, 0, z);
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    extrasBarra.push({
      tipo,
      x,
      z,
      altura: CONFIG.alimentos.alturaCaidaInicial,
      enSuelo: false,
      usado: false,
      radio: CONFIG.alimentos.radioRecoleccion,
      malla,
    });
  }

  function procesarConsumoBarra(tipo, jugador, callbacks) {
    const meta = CONFIG.objetivo[tipo];
    if (recolectados[tipo] < meta) {
      recolectados[tipo] += 1;
      let curado = 0;
      if (jugador.estado.vida < jugador.estado.vidaMaxima) {
        curado = jugador.curar(CONFIG.alimentos.consumoBarra.cura);
      }
      callbacks?.onRecoger?.(tipo, curado);
    } else {
      recolectados[tipo] += 1;
      excesosConsumoBarra += 1;
      const dano = excesosConsumoBarra * CONFIG.alimentos.consumoBarra.penalizacionBase;
      callbacks?.onRecoger?.(tipo, 0);
      const perdido = jugador.recibirDano(dano);
      if (perdido > 0) {
        callbacks?.onPeligro?.(tipo, perdido);
      }
    }
  }

  function tieneTodosLosObjetivos() {
    return (
      recolectados.agua >= CONFIG.objetivo.agua &&
      recolectados.pollo >= CONFIG.objetivo.pollo &&
      recolectados.refresco >= CONFIG.objetivo.refresco &&
      recolectados.pan >= CONFIG.objetivo.pan
    );
  }

  function actualizar(dt, jugador, callbacks) {
    tiempoTotal += dt;

    // Aparición periódica de chocolates y yogures desde el cielo
    temporizadorCaida -= dt;
    if (temporizadorCaida <= 0) {
      temporizadorCaida = CONFIG.alimentos.intervaloCaidaPeligro;
      generarPeligroDesdeCielo(jugador.estado.posicion);
    }

    // Aparición repartida en el tiempo de las 5 hamburguesas
    if (hamburguesasLanzadas < CONFIG.alimentos.hamburguesas.cantidad) {
      temporizadorHamburguesa -= dt;
      if (temporizadorHamburguesa <= 0) {
        temporizadorHamburguesa = CONFIG.alimentos.hamburguesas.intervaloCaida;
        hamburguesasLanzadas += 1;
        generarHamburguesaDesdeCielo(jugador.estado.posicion);
      }
    }

    // Aparición repartida en el tiempo de los 3 refrescos
    if (refrescosLanzados < CONFIG.alimentos.refrescos.cantidad) {
      temporizadorRefresco -= dt;
      if (temporizadorRefresco <= 0) {
        temporizadorRefresco = CONFIG.alimentos.refrescos.intervaloCaida;
        refrescosLanzados += 1;
        generarRefrescoDesdeCielo(jugador.estado.posicion);
      }
    }

    // Aparición repartida de provisiones adicionales (pollo, pan, agua) para poder superar el límite
    const tiposExtras = CONFIG.alimentos.consumoBarra.extrasTipos;
    if (extrasLanzados < tiposExtras.length) {
      temporizadorExtra -= dt;
      if (temporizadorExtra <= 0) {
        temporizadorExtra = CONFIG.alimentos.consumoBarra.extrasIntervalo;
        const tipoExtra = tiposExtras[extrasLanzados];
        extrasLanzados += 1;
        generarExtraBarraDesdeCielo(tipoExtra, jugador.estado.posicion);
      }
    }

    const posJug = jugador.estado.posicion;
    const radioJug = jugador.estado.radio;

    // 1. Alimentos recolectables (agua, pollo, refresco, manas, pan)
    for (const item of recolectables) {
      if (!item.activo) continue;

      item.malla.cuerpo.rotation.y += dt * 1.4;
      item.malla.cuerpo.position.y = Math.sin(tiempoTotal * 3 + item.x) * 0.08 + 0.06;

      const dx = posJug.x - item.x;
      const dz = posJug.z - item.z;
      const dist = Math.hypot(dx, dz);
      const minDist = radioJug + item.radio;

      if (dist <= minDist + 0.08) {
        // Resolución sólida para que nunca atraviese el alimento antes de recogerlo
        if (dist > 0.0001 && dist < minDist) {
          const emp = minDist - dist;
          posJug.x += (dx / dist) * emp;
          posJug.z += (dz / dist) * emp;
        }

        // Recolecta y aplica curación (+10 si vida < máx) o penalización progresiva si excede
        item.activo = false;
        item.malla.grupo.visible = false;
        procesarConsumoBarra(item.tipo, jugador, callbacks);
      }
    }

    // 2. Peligros que caen del cielo (chocolate, yogur)
    for (let i = peligros.length - 1; i >= 0; i--) {
      const pel = peligros[i];

      if (!pel.enSuelo) {
        pel.altura -= CONFIG.alimentos.velocidadCaida * dt;
        if (pel.altura <= 0) {
          pel.altura = 0;
          pel.enSuelo = true;
        }
        pel.malla.cuerpo.position.y = pel.altura;
        pel.malla.cuerpo.rotation.y += dt * 2.5;
        const factor = 1 - Math.min(1, pel.altura / CONFIG.alimentos.alturaCaidaInicial);
        pel.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        pel.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        pel.tiempoEnSuelo += dt;
        pel.malla.cuerpo.rotation.y += dt * 0.7;
        if (pel.tiempoEnSuelo >= CONFIG.alimentos.tiempoEnSueloPeligro) {
          scene.remove(pel.malla.grupo);
          peligros.splice(i, 1);
          continue;
        }
      }

      // Solo colisiona cuando está a la altura del jugador (y <= 1.55)
      if (pel.altura <= 1.55) {
        const dx = posJug.x - pel.x;
        const dz = posJug.z - pel.z;
        const dist = Math.hypot(dx, dz);
        const minDist = radioJug + pel.radio;

        if (dist < minDist) {
          // Empuja al jugador fuera para que no atraviese el alimento
          const nx = dist > 0.0001 ? dx / dist : 0;
          const nz = dist > 0.0001 ? dz / dist : 1;
          const emp = minDist - dist + 0.12;
          posJug.x += nx * emp;
          posJug.z += nz * emp;

          // Resta -10 de vida cada vez que toca al jugador
          if (jugador.estado.tiempoInvulnerableAlimento <= 0) {
            jugador.estado.tiempoInvulnerableAlimento = CONFIG.jugador.invulnerabilidadAlimento;
            posJug.x += nx * CONFIG.alimentos.empujePeligro;
            posJug.z += nz * CONFIG.alimentos.empujePeligro;
            const perdido = jugador.recibirDano(CONFIG.alimentos.danoPeligro);
            if (perdido > 0) {
              callbacks?.onPeligro?.(pel.tipo, perdido);
            }
          }
        }
      }
    }

    // 3. Hamburguesas (5 caen repartidas en el tiempo; cada una resta 10 puntos de vida una sola vez)
    for (const hamb of hamburguesas) {
      if (hamb.usada) continue;

      if (!hamb.enSuelo) {
        hamb.altura -= CONFIG.alimentos.hamburguesas.velocidadCaida * dt;
        if (hamb.altura <= 0) {
          hamb.altura = 0;
          hamb.enSuelo = true;
        }
        hamb.malla.cuerpo.position.y = hamb.altura;
        hamb.malla.cuerpo.rotation.y += dt * 2.1;
        const factor = 1 - Math.min(1, hamb.altura / CONFIG.alimentos.alturaCaidaInicial);
        hamb.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        hamb.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        hamb.malla.cuerpo.rotation.y += dt * 0.8;
      }

      if (hamb.altura <= 1.55) {
        const dx = posJug.x - hamb.x;
        const dz = posJug.z - hamb.z;
        const dist = Math.hypot(dx, dz);
        const minDist = radioJug + hamb.radio;

        if (dist < minDist) {
          hamb.usada = true;
          hamb.malla.grupo.visible = false;
          const perdido = jugador.recibirDano(CONFIG.alimentos.hamburguesas.dano);
          if (perdido > 0) {
            callbacks?.onPeligro?.('hamburguesa', perdido);
          }
        }
      }
    }

    // 4. Refrescos (3 caen en la sala: el necesario suma +10 o +50 si < 30 vida; los extras restan -10, -20...)
    const cfgRef = CONFIG.alimentos.refrescos;
    for (const ref of refrescos) {
      if (ref.usado) continue;

      if (!ref.enSuelo) {
        ref.altura -= cfgRef.velocidadCaida * dt;
        if (ref.altura <= 0) {
          ref.altura = 0;
          ref.enSuelo = true;
        }
        ref.malla.cuerpo.position.y = ref.altura;
        ref.malla.cuerpo.rotation.y += dt * 2.1;
        const factor = 1 - Math.min(1, ref.altura / CONFIG.alimentos.alturaCaidaInicial);
        ref.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        ref.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        ref.malla.cuerpo.rotation.y += dt * 1.1;
      }

      if (ref.altura <= 1.55) {
        const dx = posJug.x - ref.x;
        const dz = posJug.z - ref.z;
        const dist = Math.hypot(dx, dz);
        const minDist = radioJug + ref.radio;

        if (dist < minDist) {
          ref.usado = true;
          ref.malla.grupo.visible = false;

          if (recolectados.refresco < CONFIG.objetivo.refresco) {
            recolectados.refresco += 1;
            const cantidadCura =
              jugador.estado.vida < cfgRef.umbralVida ? cfgRef.cura : cfgRef.curaBarra;
            let curado = 0;
            if (jugador.estado.vida < jugador.estado.vidaMaxima) {
              curado = jugador.curar(cantidadCura);
            }
            callbacks?.onRecoger?.('refresco', curado);
          } else {
            recolectados.refresco += 1;
            excesosRefresco += 1;
            const dano = excesosRefresco * cfgRef.penalizacionBase;
            callbacks?.onRecoger?.('refresco', 0);
            const perdido = jugador.recibirDano(dano);
            if (perdido > 0) {
              callbacks?.onPeligro?.('refresco', perdido);
            }
          }
        }
      }
    }

    // 5. Provisiones adicionales de la barra (pollo, pan, agua)
    for (const extra of extrasBarra) {
      if (extra.usado) continue;

      if (!extra.enSuelo) {
        extra.altura -= CONFIG.alimentos.velocidadCaida * dt;
        if (extra.altura <= 0) {
          extra.altura = 0;
          extra.enSuelo = true;
        }
        extra.malla.cuerpo.position.y = extra.altura;
        extra.malla.cuerpo.rotation.y += dt * 1.8;
        const factor = 1 - Math.min(1, extra.altura / CONFIG.alimentos.alturaCaidaInicial);
        extra.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        extra.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        extra.malla.cuerpo.rotation.y += dt * 1.4;
        extra.malla.cuerpo.position.y = Math.sin(tiempoTotal * 3 + extra.x) * 0.08 + 0.06;
      }

      if (extra.altura <= 1.55) {
        const dx = posJug.x - extra.x;
        const dz = posJug.z - extra.z;
        const dist = Math.hypot(dx, dz);
        const minDist = radioJug + extra.radio;

        if (dist <= minDist + 0.08) {
          if (dist > 0.0001 && dist < minDist) {
            const emp = minDist - dist;
            posJug.x += (dx / dist) * emp;
            posJug.z += (dz / dist) * emp;
          }
          extra.usado = true;
          extra.malla.grupo.visible = false;
          procesarConsumoBarra(extra.tipo, jugador, callbacks);
        }
      }
    }
  }

  return {
    recolectados,
    reiniciar,
    tieneTodosLosObjetivos,
    actualizar,
  };
}
