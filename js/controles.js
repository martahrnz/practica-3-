export function crearControles(onAtacar, onChutar) {
  const estado = {
    arriba: false,
    abajo: false,
    izquierda: false,
    derecha: false,
  };

  function manejarTecla(evento, presionada) {
    const code = evento.code;
    if (code === 'KeyW' || code === 'ArrowUp') {
      estado.arriba = presionada;
      evento.preventDefault();
    } else if (code === 'KeyS' || code === 'ArrowDown') {
      estado.abajo = presionada;
      evento.preventDefault();
    } else if (code === 'KeyA' || code === 'ArrowLeft') {
      estado.izquierda = presionada;
      evento.preventDefault();
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      estado.derecha = presionada;
      evento.preventDefault();
    } else if (code === 'Space') {
      evento.preventDefault();
      if (presionada && !evento.repeat) {
        onAtacar?.();
      }
    } else if (code === 'Enter' || code === 'NumpadEnter') {
      if (presionada && !evento.repeat) {
        evento.preventDefault();
        onChutar?.();
      }
    }
  }

  function onKeyDown(e) {
    manejarTecla(e, true);
  }

  function onKeyUp(e) {
    manejarTecla(e, false);
  }

  function limpiar() {
    estado.arriba = false;
    estado.abajo = false;
    estado.izquierda = false;
    estado.derecha = false;
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', limpiar);

  return {
    estado,
    limpiar,
  };
}
