import * as THREE from 'three';

function crearModeloNutribuddy(texturaSombra) {
  const raiz = new THREE.Group();

  const matCuerpo = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    roughness: 0.42,
    metalness: 0.04,
  });
  const matCuerpoClaro = new THREE.MeshStandardMaterial({
    color: 0x4ade80,
    roughness: 0.45,
  });
  const matHoja = new THREE.MeshStandardMaterial({
    color: 0x84cc16,
    roughness: 0.5,
  });
  const matTallo = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.78,
  });
  const matCinta = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.55,
  });
  const matBlanco = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.35,
  });
  const matPielGuante = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.52,
  });
  const matPupila = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.14,
  });
  const matRubor = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    roughness: 0.65,
  });
  const matSonrisa = new THREE.MeshStandardMaterial({
    color: 0x14532d,
    roughness: 0.48,
  });
  const matLengua = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    roughness: 0.55,
  });
  const matPierna = new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.62,
  });
  const matOro = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.25,
    metalness: 0.6,
  });

  // Sombra de contacto en el suelo
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 1.45),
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

  // Cuerpo completo para animaciones de flotar, hablar y saltar
  const cuerpo = new THREE.Group();
  raiz.add(cuerpo);

  // Piernas y zapatillas deportivas
  const crearPierna = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.2, 0.38, 0);

    const pierna = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.24, 12), matPierna);
    pierna.position.y = -0.12;
    pierna.castShadow = true;

    const zapatilla = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.11, 0.3), matBlanco);
    zapatilla.position.set(0, -0.31, 0.04);
    zapatilla.castShadow = true;

    const punta = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), matBlanco);
    punta.scale.set(1, 0.55, 0.9);
    punta.position.set(0, -0.315, 0.16);

    const franja = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.036, 0.18), matCinta);
    franja.position.set(0, -0.305, 0.04);

    const suela = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.33), matSonrisa);
    suela.position.set(0, -0.36, 0.045);

    pivote.add(pierna, zapatilla, punta, franja, suela);
    return pivote;
  };

  const piernaIzq = crearPierna(-1);
  const piernaDer = crearPierna(1);
  cuerpo.add(piernaIzq, piernaDer);

  // Torso / cabeza en forma de manzana amigable (LatheGeometry suave)
  const puntosPerfil = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.24, 0.04),
    new THREE.Vector2(0.46, 0.18),
    new THREE.Vector2(0.57, 0.42),
    new THREE.Vector2(0.59, 0.68),
    new THREE.Vector2(0.52, 0.92),
    new THREE.Vector2(0.36, 1.08),
    new THREE.Vector2(0.16, 1.08),
    new THREE.Vector2(0.001, 1.02),
  ];
  const manzana = new THREE.Mesh(new THREE.LatheGeometry(puntosPerfil, 24), matCuerpo);
  manzana.position.y = 0.36;
  manzana.castShadow = true;
  manzana.receiveShadow = true;
  cuerpo.add(manzana);

  // Brillo frontal sutil
  const vientre = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), matCuerpoClaro);
  vientre.scale.set(0.92, 0.85, 0.42);
  vientre.position.set(0, 0.86, 0.34);
  cuerpo.add(vientre);

  // Cinta deportiva naranja/blanca en la frente
  const cinta = new THREE.Mesh(new THREE.TorusGeometry(0.495, 0.055, 10, 28), matCinta);
  cinta.rotation.x = Math.PI / 2 - 0.14;
  cinta.position.set(0, 1.24, 0.03);
  cinta.castShadow = true;
  cuerpo.add(cinta);

  const cintaBlanca = new THREE.Mesh(new THREE.TorusGeometry(0.506, 0.018, 8, 28), matBlanco);
  cintaBlanca.rotation.x = Math.PI / 2 - 0.14;
  cintaBlanca.position.set(0, 1.24, 0.03);
  cuerpo.add(cintaBlanca);

  // Tallo y hoja verde brillante arriba
  const tallo = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.05, 0.24, 10), matTallo);
  tallo.position.set(0.02, 1.48, 0);
  tallo.rotation.z = -0.18;
  tallo.castShadow = true;
  cuerpo.add(tallo);

  const hoja = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), matHoja);
  hoja.scale.set(1.5, 0.28, 0.78);
  hoja.position.set(0.22, 1.54, 0.02);
  hoja.rotation.z = 0.38;
  hoja.castShadow = true;
  cuerpo.add(hoja);

  // Ojos grandes y expresivos mirando hacia +Z
  for (const lado of [-1, 1]) {
    const ojo = new THREE.Group();
    ojo.position.set(lado * 0.2, 1.0, 0.51);
    ojo.rotation.y = lado * 0.24;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), matBlanco);
    sclera.scale.set(0.92, 1.12, 0.45);

    const pupila = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), matPupila);
    pupila.scale.set(0.95, 1.05, 0.42);
    pupila.position.set(-lado * 0.01, -0.01, 0.04);

    const brillo = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), matBlanco);
    brillo.position.set(-lado * 0.03, 0.035, 0.06);

    ojo.add(sclera, pupila, brillo);
    cuerpo.add(ojo);

    const mejilla = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), matRubor);
    mejilla.scale.set(1.2, 0.7, 0.4);
    mejilla.position.set(lado * 0.32, 0.86, 0.47);
    cuerpo.add(mejilla);
  }

  // Sonrisa alegre que se anima al hablar
  const bocaGrupo = new THREE.Group();
  bocaGrupo.position.set(0, 0.81, 0.54);
  const sonrisa = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.026, 8, 16, Math.PI),
    matSonrisa
  );
  sonrisa.rotation.z = Math.PI;
  const lengua = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), matLengua);
  lengua.scale.set(1.1, 0.58, 0.5);
  lengua.position.set(0, -0.075, -0.01);
  bocaGrupo.add(sonrisa, lengua);
  cuerpo.add(bocaGrupo);

  // Cordón y silbato dorado deportivo en el pecho
  const cordon = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 8, 16, Math.PI), matBlanco);
  cordon.position.set(0, 0.73, 0.51);
  cordon.rotation.z = Math.PI;
  cordon.rotation.x = -0.3;
  const silbato = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 14), matOro);
  silbato.rotation.x = Math.PI / 2;
  silbato.position.set(0, 0.56, 0.57);
  cuerpo.add(cordon, silbato);

  // Brazos articulados
  const crearBrazo = (lado) => {
    const pivote = new THREE.Group();
    pivote.position.set(lado * 0.54, 0.9, 0.02);

    const brazo = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.28, 6, 10), matPierna);
    brazo.position.set(lado * 0.06, -0.14, 0);
    brazo.rotation.z = lado * 0.28;
    brazo.castShadow = true;

    const mano = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), matPielGuante);
    mano.position.set(lado * 0.13, -0.31, 0.02);
    mano.castShadow = true;

    pivote.add(brazo, mano);
    return pivote;
  };

  const brazoIzq = crearBrazo(-1);
  const brazoDer = crearBrazo(1);
  cuerpo.add(brazoIzq, brazoDer);

  return {
    raiz,
    sombra,
    cuerpo,
    bocaGrupo,
    brazoIzq,
    brazoDer,
    piernaIzq,
    piernaDer,
  };
}

export function crearNutribuddy3D(scene, texturaSombra) {
  const modelo = crearModeloNutribuddy(texturaSombra);
  modelo.raiz.visible = false;
  scene.add(modelo.raiz);

  let tiempo = 0;

  function actualizar(dt, { hablando = false, saludando = false, caminando = false } = {}) {
    tiempo += dt;

    const bob = hablando ? Math.abs(Math.sin(tiempo * 8.2)) * 0.075 : Math.sin(tiempo * 3.1) * 0.03;
    modelo.cuerpo.position.y = bob;

    const escalaBoca = hablando ? 0.85 + Math.abs(Math.sin(tiempo * 14)) * 0.42 : 0.78;
    modelo.bocaGrupo.scale.set(1, escalaBoca, 1);

    if (saludando) {
      modelo.brazoDer.rotation.z = 2.15 + Math.sin(tiempo * 11) * 0.35;
      modelo.brazoIzq.rotation.z = -0.18 + Math.sin(tiempo * 3.2) * 0.08;
    } else if (hablando) {
      modelo.brazoDer.rotation.z = 0.75 + Math.sin(tiempo * 7.5) * 0.28;
      modelo.brazoIzq.rotation.z = -0.45 - Math.cos(tiempo * 6.2) * 0.22;
    } else {
      modelo.brazoDer.rotation.z = THREE.MathUtils.damp(modelo.brazoDer.rotation.z, 0.12, 8, dt);
      modelo.brazoIzq.rotation.z = THREE.MathUtils.damp(modelo.brazoIzq.rotation.z, -0.12, 8, dt);
    }

    if (caminando) {
      const p = Math.sin(tiempo * 14) * 0.6;
      modelo.piernaIzq.rotation.x = p;
      modelo.piernaDer.rotation.x = -p;
    } else {
      modelo.piernaIzq.rotation.x = THREE.MathUtils.damp(modelo.piernaIzq.rotation.x, 0, 10, dt);
      modelo.piernaDer.rotation.x = THREE.MathUtils.damp(modelo.piernaDer.rotation.x, 0, 10, dt);
    }
  }

  return {
    modelo,
    actualizar,
  };
}
