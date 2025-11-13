export interface Movie {
  id: number;
  title: string;
  genre?: string;
  rating?: number;
  posterUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateMovieDto {
  title: string;
  genre?: string;
  rating?: number;
  posterUrl?: string;
}

export interface UpdateMovieDto {
  title: string;
  genre?: string;
  rating?: number;
  posterUrl?: string;
}
