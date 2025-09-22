import { useState, useEffect } from 'react'
import Container from './components/Container'
import Card from './components/Card'
import BarraBusqueda from './components/BarraBusqueda'
import FiltrosPeliculas from './components/FiltrosPeliculas'
import { obtenerPeliculasPopulares } from './API/api'
import './App.css'

function App() {
  const [peliculas, setPeliculas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [textoBusqueda, setTextoBusqueda] = useState('')
  const [filtros, setFiltros] = useState({
    genero: 'Todos',
    anio: '',
    puntuacionMinima: '0'
  })

  useEffect(() => {
    async function cargarPeliculas() {
      try {
        setCargando(true)
        const peliculasObtenidas = await obtenerPeliculasPopulares()
        setPeliculas(peliculasObtenidas)
      } catch (err) {
        setError('Error al cargar las peliculas')
        console.error('Error:', err)
      } finally {
        setCargando(false)
      }
    }

    cargarPeliculas()
  }, [])

  function filtrarPeliculas() {
    let peliculasFiltradas = []

    for (let i = 0; i < peliculas.length; i++) {
      const pelicula = peliculas[i]
      let cumpleFiltros = true

      // Filtro por texto de búsqueda
      if (textoBusqueda.length > 0) {
        const tituloMinuscula = pelicula.title.toLowerCase()
        const busquedaMinuscula = textoBusqueda.toLowerCase()
        let coincide = false

        for (let j = 0; j <= tituloMinuscula.length - busquedaMinuscula.length; j++) {
          let textoCoincide = true
          for (let k = 0; k < busquedaMinuscula.length; k++) {
            if (tituloMinuscula[j + k] !== busquedaMinuscula[k]) {
              textoCoincide = false
              break
            }
          }
          if (textoCoincide) {
            coincide = true
            break
          }
        }

        if (!coincide) {
          cumpleFiltros = false
        }
      }

      // Filtro por año
      if (filtros.anio !== '' && cumpleFiltros) {
        const anioPelicula = pelicula.release_date.substring(0, 4)
        if (anioPelicula !== filtros.anio) {
          cumpleFiltros = false
        }
      }

      // Filtro por puntuación mínima
      if (cumpleFiltros) {
        const puntuacionMinima = parseFloat(filtros.puntuacionMinima)
        if (pelicula.vote_average < puntuacionMinima) {
          cumpleFiltros = false
        }
      }

      if (cumpleFiltros) {
        peliculasFiltradas.push(pelicula)
      }
    }

    return peliculasFiltradas
  }

  const peliculasParaMostrar = filtrarPeliculas()

  if (cargando) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl">Cargando peliculas...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <Container>
      <div className="min-h-screen bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-8">
            Peliculas Populares
          </h1>

          <BarraBusqueda
            textoBusqueda={textoBusqueda}
            alCambiarTexto={setTextoBusqueda}
          />

          <FiltrosPeliculas
            filtros={filtros}
            alCambiarFiltros={setFiltros}
          />

          <div className="resultados-info mb-4">
            <p className="text-gray-300 text-center">
              Mostrando {peliculasParaMostrar.length} de {peliculas.length} peliculas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {peliculasParaMostrar.map((pelicula) => (
              <Card key={pelicula.id} pelicula={pelicula} />
            ))}
          </div>

          {peliculasParaMostrar.length === 0 && !cargando && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No se encontraron peliculas con los filtros seleccionados
              </p>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}

export default App
