function FiltrosPeliculas({ filtros, alCambiarFiltros }) {
  const generosPosibles = [
    'Todos',
    'Accion',
    'Drama',
    'Comedia',
    'Terror',
    'Romance',
    'Ciencia ficcion',
    'Fantasia',
    'Aventura',
    'Thriller'
  ]

  function manejarCambioGenero(evento) {
    const nuevoGenero = evento.target.value
    alCambiarFiltros({
      ...filtros,
      genero: nuevoGenero
    })
  }

  function manejarCambioAnio(evento) {
    const nuevoAnio = evento.target.value
    alCambiarFiltros({
      ...filtros,
      anio: nuevoAnio
    })
  }

  function manejarCambioPuntuacion(evento) {
    const nuevaPuntuacion = evento.target.value
    alCambiarFiltros({
      ...filtros,
      puntuacionMinima: nuevaPuntuacion
    })
  }

  function limpiarFiltros() {
    alCambiarFiltros({
      genero: 'Todos',
      anio: '',
      puntuacionMinima: '0'
    })
  }

  return (
    <div className="filtros-contenedor">
      <h3 className="filtros-titulo">Filtros</h3>

      <div className="filtros-grid">
        <div className="filtro-grupo">
          <label className="filtro-etiqueta">Genero:</label>
          <select
            value={filtros.genero}
            onChange={manejarCambioGenero}
            className="filtro-select"
          >
            {generosPosibles.map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
          </select>
        </div>

        <div className="filtro-grupo">
          <label className="filtro-etiqueta">Año:</label>
          <input
            type="number"
            value={filtros.anio}
            onChange={manejarCambioAnio}
            placeholder="2024"
            className="filtro-input"
            min="1900"
            max="2024"
          />
        </div>

        <div className="filtro-grupo">
          <label className="filtro-etiqueta">Puntuacion minima:</label>
          <select
            value={filtros.puntuacionMinima}
            onChange={manejarCambioPuntuacion}
            className="filtro-select"
          >
            <option value="0">Todas</option>
            <option value="5">5+ ⭐</option>
            <option value="6">6+ ⭐</option>
            <option value="7">7+ ⭐</option>
            <option value="8">8+ ⭐</option>
            <option value="9">9+ ⭐</option>
          </select>
        </div>

        <div className="filtro-grupo">
          <button
            onClick={limpiarFiltros}
            className="boton-limpiar"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  )
}

export default FiltrosPeliculas