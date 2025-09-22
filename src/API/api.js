export async function obtenerPeliculasPopulares() {
  const claveApi = 'f276b2f500224d77d975391bfa232cdb'
  const urlApi = `https://api.themoviedb.org/3/movie/popular?api_key=${claveApi}&language=es-ES&page=1`

  try {
    const respuesta = await fetch(urlApi)

    if (!respuesta.ok) {
      throw new Error('Error al obtener las peliculas')
    }

    const datos = await respuesta.json()
    return datos.results
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}