function BarraBusqueda({ textoBusqueda, alCambiarTexto }) {
  function manejarCambioBusqueda(evento) {
    const nuevoTexto = evento.target.value
    alCambiarTexto(nuevoTexto)
  }

  return (
    <div className="barra-busqueda-contenedor">
      <div className="barra-busqueda-wrapper">
        <input
          type="text"
          value={textoBusqueda}
          onChange={manejarCambioBusqueda}
          placeholder="Buscar peliculas por titulo..."
          className="barra-busqueda-input"
        />
        <div className="icono-busqueda">
          🔍
        </div>
      </div>
    </div>
  )
}

export default BarraBusqueda