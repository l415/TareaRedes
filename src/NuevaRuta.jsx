import React from 'react';

function NuevaRuta() {
  return (
    <div className="step-content">
      <h2>¡Hola! Soy una nueva ruta !!!</h2>
      <div className="demo-box interactive">
        <h1 className="titulo-colorido">Ruta detectada con éxito</h1>
        <p>Esta es una página completamente independiente cargada por React Router.</p>
      </div>
      <p>Como puedes ver, la URL en tu navegador ha cambiado sin necesidad de recargar todo el sitio. ¡Eso es el poder de una SPA!</p>
    </div>
  );
}

export default NuevaRuta;
