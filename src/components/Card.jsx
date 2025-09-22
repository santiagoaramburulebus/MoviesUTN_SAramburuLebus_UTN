function Card({ pelicula }) {
  let descripcionCorta = pelicula.overview
  if (descripcionCorta.length > 150) {
    descripcionCorta = descripcionCorta.substring(0, 150) + '...'
  }

  let puntuacionRedondeada = Math.round(pelicula.vote_average * 10) / 10

  return (
    <div className="pelicula-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}
        alt={pelicula.title}
        className="pelicula-imagen"
      />
      <div className="pelicula-contenido">
        <h3 className="pelicula-titulo">
          {pelicula.title}
        </h3>
        <p className="pelicula-fecha">
          Fecha: {pelicula.release_date}
        </p>
        <p className="pelicula-puntuacion">
          ⭐ {puntuacionRedondeada}
        </p>
        <p className="pelicula-descripcion">
          {descripcionCorta}
        </p>
      </div>
    </div>
  )
}

export default Card