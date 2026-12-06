import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { Movie } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API_URL}/api/movies`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json() as Promise<Movie[]>
      })
      .then((data) => setMovies(data))
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return <p className="text-danger">Could not load movies: {error}</p>
  }

  return (
    <div>
      <h1>Movies</h1>
      <ul className="list-unstyled">
        {movies.map((movie) => (
          <li key={movie.id} className="mb-3">
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
            <pre>{JSON.stringify(movie, null, 2)}</pre>
          </li>
        ))}
      </ul>
    </div>
  )
}