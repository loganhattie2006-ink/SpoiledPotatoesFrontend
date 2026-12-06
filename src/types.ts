export interface Genre {
  id: number
  name: string
}

export interface Rating {
  id: number
  name: string
}

export interface Movie {
  id: number
  title: string
  description: string
  runtime: number
  released: string // JSON dates arrive as text
  imageUrl: string
  director: string
  genreId: number
  genre: Genre
  ageRatingId: number
  ageRating: Rating
}

// for /api/movies/{id} response
export interface Review {
  id: number
  rating: number
  description: string
  createdDate: string
  creatorName: string | null
}

export interface MovieDetail extends Movie {
  reviews: Review[]
}