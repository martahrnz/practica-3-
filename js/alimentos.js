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
  } else if (tipo === 'legumbre') {
    const matCuenco = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.55 });
    const matBorde = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 });
    const matCaldo = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.5 });
    const matGrano1 = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.45 });
    const matGrano2 = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55 });
    const matGuisante = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.4 });

    const cuenco = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.16, 0.22, 16), matCuenco);
    cuenco.position.y = 0.16;
    cuenco.castShadow = true;
    const borde = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 18), matBorde);
    borde.rotation.x = Math.PI / 2;
    borde.position.y = 0.27;
    const caldo = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 16), matCaldo);
    caldo.position.y = 0.245;
    cuerpo.add(cuenco, borde, caldo);

    const granos = [
      [0, 0.28, 0, matGrano1],
      [0.09, 0.28, 0.06, matGrano2],
      [-0.09, 0.28, 0.05, matGuisante],
      [0.04, 0.28, -0.1, matGrano1],
      [-0.08, 0.28, -0.08, matGrano2],
      [0.14, 0.27, -0.04, matGuisante],
      [-0.14, 0.27, -0.01, matGrano1],
      [0.02, 0.31, 0.03, matGrano2],
      [-0.04, 0.3, -0.03, matGrano1],
    ];
    for (const [gx, gy, gz, mat] of granos) {
      const grano = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), mat);
      grano.position.set(gx, gy, gz);
      cuerpo.add(grano);
    }
  } else if (tipo === 'zanahoria') {
    const matZanahoria = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
    const matHoja = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 });

    const raizGrupo = new THREE.Group();
    raizGrupo.position.y = 0.32;
    raizGrupo.rotation.z = -0.32;

    const cono = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.56, 14), matZanahoria);
    cono.rotation.x = Math.PI;
    cono.castShadow = true;
    raizGrupo.add(cono);

    for (const [ox, rot] of [
      [-0.05, -0.28],
      [0, 0],
      [0.05, 0.28],
    ]) {
      const hoja = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.16, 4, 6), matHoja);
      hoja.position.set(ox, 0.35, 0);
      hoja.rotation.z = rot;
      raizGrupo.add(hoja);
    }
    cuerpo.add(raizGrupo);
  } else if (tipo === 'manzana') {
    const matManzana = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.24 });
    const matTallo = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
    const matHoja = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.45 });

    const fruta = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), matManzana);
    fruta.scale.set(1.06, 0.9, 1.06);
    fruta.position.y = 0.26;
    fruta.castShadow = true;

    const tallo = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.14, 8), matTallo);
    tallo.position.set(0, 0.48, 0);
    tallo.rotation.z = 0.16;

    const hoja = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), matHoja);
    hoja.scale.set(1.3, 0.25, 0.7);
    hoja.position.set(0.09, 0.5, 0);
    hoja.rotation.z = 0.45;

    cuerpo.add(fruta, tallo, hoja);
  } else if (tipo === 'galletas') {
    const matGalleta = new THREE.MeshStandardMaterial({ color: 0xd99b4e, roughness: 0.72 });
    const matChispas = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.5 });

    const discos = [
      [0, 0.14, 0, 0.05],
      [0.06, 0.25, -0.04, -0.18],
      [-0.05, 0.36, 0.05, 0.22],
    ];
    for (const [gx, gy, gz, rotZ] of discos) {
      const galleta = new THREE.Group();
      const masa = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.08, 14), matGalleta);
      masa.castShadow = true;
      galleta.add(masa);

      for (const [cx, cz] of [
        [0.08, 0.07],
        [-0.09, 0.05],
        [0.02, -0.1],
        [-0.06, -0.08],
      ]) {
        const chispa = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), matChispas);
        chispa.position.set(cx, 0.04, cz);
        galleta.add(chispa);
      }

      galleta.position.set(gx, gy, gz);
      galleta.rotation.z = rotZ;
      cuerpo.add(galleta);
    }
  } else if (tipo === 'bocadillo') {
    const matPan = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.68 });
    const matJamon = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.55 });
    const matQueso = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42 });
    const matLechuga = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55 });

    const panInf = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 6, 12), matPan);
    panInf.rotation.z = Math.PI / 2;
    panInf.scale.set(1, 1, 0.62);
    panInf.position.y = 0.17;
    panInf.castShadow = true;

    const jamon = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.26), matJamon);
    jamon.position.set(0, 0.23, 0.02);

    const queso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.035, 0.28), matQueso);
    queso.position.set(0, 0.26, -0.01);
    queso.rotation.y = 0.08;

    const lechuga = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.27), matLechuga);
    lechuga.position.set(0, 0.29, 0.02);

    const panSup = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 6, 12), matPan);
    panSup.rotation.z = Math.PI / 2;
    panSup.scale.set(1, 1, 0.65);
    panSup.position.y = 0.35;
    panSup.castShadow = true;

    cuerpo.add(panInf, jamon, queso, lechuga, panSup);
  } else if (tipo === 'platano') {
    const matPlatano = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.38 });
    const matPunta = new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.7 });

    const curva = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.26, 0.42, 0),
      new THREE.Vector3(-0.1, 0.22, 0),
      new THREE.Vector3(0.1, 0.21, 0),
      new THREE.Vector3(0.28, 0.38, 0),
    ]);
    const cuerpoPlatano = new THREE.Mesh(new THREE.TubeGeometry(curva, 14, 0.075, 10, false), matPlatano);
    cuerpoPlatano.castShadow = true;

    const puntaIzq = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.045, 0.08, 8), matPunta);
    puntaIzq.position.set(-0.28, 0.45, 0);
    puntaIzq.rotation.z = 0.7;

    const puntaDer = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), matPunta);
    puntaDer.position.set(0.29, 0.4, 0);

    cuerpo.add(cuerpoPlatano, puntaIzq, puntaDer);
  }

  const esPeligro =
    typeof arguments[2] === 'boolean'
      ? arguments[2]
      : tipo === 'chocolate' || tipo === 'yogur' || tipo === 'hamburguesa';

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
    yogur: 0,
    legumbre: 0,
    zanahoria: 0,
    manzana: 0,
    galletas: 0,
    bocadillo: 0,
    platano: 0,
  };

  let nivelActualId = 'deporte';
  let excesosRefresco = 0;
  let excesosConsumoBarra = 0;
  let temporizadorCaida = 1.2;
  let temporizadorHamburguesa = CONFIG.alimentos.hamburguesas.primerRetraso;
  let hamburguesasLanzadas = 0;
  let temporizadorRefresco = CONFIG.alimentos.refrescos.primerRetraso;
  let refrescosLanzados = 0;
  let temporizadorExtra = CONFIG.alimentos.consumoBarra.extrasPrimerRetraso;
  let extrasLanzados = 0;
  let tipoRachaColegio = 'agua';
  let restantesRachaColegio = 0;
  let tiempoTotal = 0;

  function limpiarLista(lista) {
    for (const item of lista) {
      scene.remove(item.malla.grupo);
    }
    lista.length = 0;
  }

  function reiniciar(nivelId = nivelActualId) {
    nivelActualId = CONFIG.niveles[nivelId] ? nivelId : 'deporte';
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

    if (nivelActualId === 'colegio') {
      const cfgCol = CONFIG.niveles.colegio.alimentos;
      temporizadorCaida = 0.7;
      temporizadorHamburguesa = 9999;
      hamburguesasLanzadas = CONFIG.alimentos.hamburguesas.cantidad;
      temporizadorRefresco = 9999;
      refrescosLanzados = CONFIG.alimentos.refrescos.cantidad;
      temporizadorExtra = cfgCol.primerRetrasoBarra;
      extrasLanzados = 0;
      tipoRachaColegio = 'agua';
      restantesRachaColegio = 0;
    } else if (nivelActualId === 'excursion') {
      const cfgExc = CONFIG.niveles.excursion.alimentos;
      temporizadorCaida = 1.0;
      temporizadorHamburguesa = 9999;
      hamburguesasLanzadas = CONFIG.alimentos.hamburguesas.cantidad;
      temporizadorRefresco = 9999;
      refrescosLanzados = CONFIG.alimentos.refrescos.cantidad;
      temporizadorExtra = cfgExc.primerRetrasoBarra;
      extrasLanzados = 0;

      for (const def of cfgExc.aparicionesIniciales) {
        const yBase = def.y || 0;
        const malla = crearMallaAlimento(def.tipo, texturaSombra, false);
        malla.grupo.position.set(def.x, yBase, def.z);
        scene.add(malla.grupo);
        recolectables.push({
          tipo: def.tipo,
          x: def.x,
          y: yBase,
          z: def.z,
          radio: CONFIG.alimentos.radioRecoleccion,
          activo: true,
          malla,
        });
      }
    } else {
      temporizadorCaida = 1.2;
      temporizadorHamburguesa = CONFIG.alimentos.hamburguesas.primerRetraso;
      hamburguesasLanzadas = 0;
      temporizadorRefresco = CONFIG.alimentos.refrescos.primerRetraso;
      refrescosLanzados = 0;
      temporizadorExtra = CONFIG.alimentos.consumoBarra.extrasPrimerRetraso;
      extrasLanzados = 0;

      for (const def of CONFIG.alimentos.aparicionesIniciales) {
        const yBase = def.y || 0;
        const malla = crearMallaAlimento(def.tipo, texturaSombra, false);
        malla.grupo.position.set(def.x, yBase, def.z);
        scene.add(malla.grupo);
        recolectables.push({
          tipo: def.tipo,
          x: def.x,
          y: yBase,
          z: def.z,
          radio: CONFIG.alimentos.radioRecoleccion,
          activo: true,
          malla,
        });
      }
    }
  }

  reiniciar('deporte');

  function generarPeligroDesdeCielo(jugadorPos, obtenerAlturaPlataforma = null) {
    const cfgNivel =
      nivelActualId === 'colegio'
        ? CONFIG.niveles.colegio.alimentos
        : nivelActualId === 'excursion'
          ? CONFIG.niveles.excursion.alimentos
          : CONFIG.alimentos;
    if (peligros.length >= cfgNivel.maxPeligrosActivos) return;
    const tipos = cfgNivel.tiposPeligro;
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

    const sueloY = obtenerAlturaPlataforma ? obtenerAlturaPlataforma(x, z) : 0;
    const malla = crearMallaAlimento(tipo, texturaSombra, true);
    malla.grupo.position.set(x, 0, z);
    malla.sombra.position.y = sueloY + 0.02;
    malla.anillo.position.y = sueloY + 0.03;
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    peligros.push({
      tipo,
      x,
      z,
      sueloY,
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

  function generarExtraBarraDesdeCielo(tipo, jugadorPos, obtenerAlturaPlataforma = null) {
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

    const sueloY = obtenerAlturaPlataforma ? obtenerAlturaPlataforma(x, z) : 0;
    const malla = crearMallaAlimento(tipo, texturaSombra, false);
    malla.grupo.position.set(x, 0, z);
    malla.sombra.position.y = sueloY + 0.02;
    malla.anillo.position.y = sueloY + 0.03;
    malla.cuerpo.position.y = CONFIG.alimentos.alturaCaidaInicial;
    scene.add(malla.grupo);

    extrasBarra.push({
      tipo,
      x,
      z,
      sueloY,
      altura: CONFIG.alimentos.alturaCaidaInicial,
      enSuelo: false,
      tiempoEnSuelo: 0,
      usado: false,
      radio: CONFIG.alimentos.radioRecoleccion,
      malla,
    });
  }

  function elegirSiguienteTipoColegio() {
    const cfgCol = CONFIG.niveles.colegio.alimentos;
    if (extrasLanzados < cfgCol.secuenciaInicial.length) {
      const t = cfgCol.secuenciaInicial[extrasLanzados];
      extrasLanzados += 1;
      return t;
    }
    if (restantesRachaColegio <= 0) {
      const objetivos = Object.keys(CONFIG.niveles.colegio.objetivo);
      const faltantes = objetivos.filter(
        (k) => recolectados[k] < CONFIG.niveles.colegio.objetivo[k]
      );
      const piscina = faltantes.length > 0 && Math.random() < 0.65 ? faltantes : objetivos;
      tipoRachaColegio = piscina[Math.floor(Math.random() * piscina.length)];
      restantesRachaColegio = cfgCol.repeticionesPorRacha;
    }
    restantesRachaColegio -= 1;
    return tipoRachaColegio;
  }

  function elegirSiguienteTipoExcursion() {
    const objetivos = Object.keys(CONFIG.niveles.excursion.objetivo);
    const faltantes = objetivos.filter(
      (k) => recolectados[k] < CONFIG.niveles.excursion.objetivo[k]
    );
    const piscina = faltantes.length > 0 && Math.random() < 0.6 ? faltantes : CONFIG.niveles.excursion.alimentos.extrasTipos;
    return piscina[Math.floor(Math.random() * piscina.length)];
  }

  function procesarConsumoBarra(tipo, jugador, callbacks) {
    const meta = CONFIG.niveles[nivelActualId].objetivo[tipo] ?? 0;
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
    const objetivo = CONFIG.niveles[nivelActualId].objetivo;
    return Object.entries(objetivo).every(([tipo, meta]) => (recolectados[tipo] || 0) >= meta);
  }

  function actualizar(dt, jugador, callbacks, obtenerAlturaPlataforma = null) {
    tiempoTotal += dt;
    const esColegio = nivelActualId === 'colegio';
    const esExcursion = nivelActualId === 'excursion';
    const cfgNivel = esColegio
      ? CONFIG.niveles.colegio.alimentos
      : esExcursion
        ? CONFIG.niveles.excursion.alimentos
        : CONFIG.alimentos;

    // Aparición periódica de alimentos de consumo puntual desde el cielo
    temporizadorCaida -= dt;
    if (temporizadorCaida <= 0) {
      temporizadorCaida = cfgNivel.intervaloCaidaPeligro;
      generarPeligroDesdeCielo(jugador.estado.posicion, obtenerAlturaPlataforma);
    }

    if (esColegio) {
      // En Día de colegio caen rachas rápidas de alimentos del mismo tipo para poner a prueba la memoria
      temporizadorExtra -= dt;
      if (temporizadorExtra <= 0) {
        temporizadorExtra = cfgNivel.intervaloBarra;
        if (extrasBarra.length < cfgNivel.maxBarraActivos) {
          const tipoSiguiente = elegirSiguienteTipoColegio();
          generarExtraBarraDesdeCielo(tipoSiguiente, jugador.estado.posicion, obtenerAlturaPlataforma);
        }
      }
    } else if (esExcursion) {
      // En Día de excursión caen provisiones adicionales sobre el patio o las plataformas
      temporizadorExtra -= dt;
      if (temporizadorExtra <= 0) {
        temporizadorExtra = cfgNivel.intervaloBarra;
        if (extrasBarra.length < cfgNivel.maxBarraActivos) {
          const tipoSiguiente = elegirSiguienteTipoExcursion();
          generarExtraBarraDesdeCielo(tipoSiguiente, jugador.estado.posicion, obtenerAlturaPlataforma);
        }
      }
    } else {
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
    }

    const posJug = jugador.estado.posicion;
    const radioJug = jugador.estado.radio;

    // 1. Alimentos recolectables sobre el campo o sobre plataformas
    for (const item of recolectables) {
      if (!item.activo) continue;

      item.malla.cuerpo.rotation.y += dt * 1.4;
      item.malla.cuerpo.position.y = Math.sin(tiempoTotal * 3 + item.x) * 0.08 + 0.06;

      const dx = posJug.x - item.x;
      const dz = posJug.z - item.z;
      const dist = Math.hypot(dx, dz);
      const minDist = radioJug + item.radio;
      const mismoNivel = Math.abs(posJug.y - (item.y || 0)) <= 1.05;

      if (mismoNivel && dist <= minDist + 0.08) {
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

    // 2. Peligros que caen del cielo (chocolate, yogur en deporte; chocolate, hamburguesa en colegio/excursión)
    const velocidadPel = cfgNivel.velocidadCaida;
    const tiempoSueloPel = cfgNivel.tiempoEnSueloPeligro;

    for (let i = peligros.length - 1; i >= 0; i--) {
      const pel = peligros[i];
      const baseSuelo = pel.sueloY || 0;

      if (!pel.enSuelo) {
        pel.altura -= velocidadPel * dt;
        if (pel.altura <= baseSuelo) {
          pel.altura = baseSuelo;
          pel.enSuelo = true;
        }
        pel.malla.cuerpo.position.y = pel.altura;
        pel.malla.cuerpo.rotation.y += dt * 2.5;
        const tramo = Math.max(0.1, CONFIG.alimentos.alturaCaidaInicial - baseSuelo);
        const factor = 1 - Math.min(1, (pel.altura - baseSuelo) / tramo);
        pel.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        pel.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        pel.tiempoEnSuelo += dt;
        pel.malla.cuerpo.rotation.y += dt * 0.7;
        if (pel.tiempoEnSuelo >= tiempoSueloPel) {
          scene.remove(pel.malla.grupo);
          peligros.splice(i, 1);
          continue;
        }
      }

      // Solo colisiona cuando está a la altura actual del jugador (permite esquivar saltando)
      const difSobreJugador = pel.altura - posJug.y;
      const difBajoJugador = posJug.y - pel.altura;
      if (difSobreJugador <= 1.55 && difBajoJugador <= 1.1) {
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

    // 5. Provisiones adicionales de la barra (pollo, pan, agua en deporte; racha en colegio; refuerzos en excursión)
    const velExtra = cfgNivel.velocidadCaida;
    const tiempoSueloExtra =
      esColegio || esExcursion ? cfgNivel.tiempoEnSueloBarra : Infinity;

    for (let i = extrasBarra.length - 1; i >= 0; i--) {
      const extra = extrasBarra[i];
      if (extra.usado) {
        scene.remove(extra.malla.grupo);
        extrasBarra.splice(i, 1);
        continue;
      }

      const baseSuelo = extra.sueloY || 0;
      if (!extra.enSuelo) {
        extra.altura -= velExtra * dt;
        if (extra.altura <= baseSuelo) {
          extra.altura = baseSuelo;
          extra.enSuelo = true;
        }
        extra.malla.cuerpo.position.y = extra.altura;
        extra.malla.cuerpo.rotation.y += dt * 1.8;
        const tramo = Math.max(0.1, CONFIG.alimentos.alturaCaidaInicial - baseSuelo);
        const factor = 1 - Math.min(1, (extra.altura - baseSuelo) / tramo);
        extra.malla.sombra.scale.setScalar(0.35 + factor * 0.65);
        extra.malla.anillo.scale.setScalar(1.45 - factor * 0.45);
      } else {
        extra.tiempoEnSuelo += dt;
        extra.malla.cuerpo.rotation.y += dt * 1.4;
        extra.malla.cuerpo.position.y =
          baseSuelo + Math.sin(tiempoTotal * 3 + extra.x) * 0.08 + 0.06;
        if (extra.tiempoEnSuelo >= tiempoSueloExtra) {
          scene.remove(extra.malla.grupo);
          extrasBarra.splice(i, 1);
          continue;
        }
      }

      const difSobreJugador = extra.altura - posJug.y;
      const difBajoJugador = posJug.y - extra.altura;
      if (difSobreJugador <= 1.55 && difBajoJugador <= 1.1) {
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
