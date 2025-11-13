'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { movieService } from '@/services/movieService';
import { Movie, UpdateMovieDto } from '@/types/movie';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import { FiSave, FiX } from 'react-icons/fi';

export default function EditMovie() {
  const router = useRouter();
  const params = useParams();
  const movieId = parseInt(params.id as string);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [formData, setFormData] = useState<UpdateMovieDto>({
    title: '',
    genre: '',
    rating: undefined,
    posterUrl: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const data = await movieService.getMovieById(movieId);
        setMovie(data);
        setFormData({
          title: data.title,
          genre: data.genre || '',
          rating: data.rating,
          posterUrl: data.posterUrl || '',
        });
      } catch (error) {
        console.error('Error fetching movie:', error);
        alert('Failed to load movie. Redirecting to home...');
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchMovie();
    }
  }, [movieId, router]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }

    if (formData.genre && formData.genre.length > 100) {
      newErrors.genre = 'Genre cannot exceed 100 characters';
    }

    if (formData.rating !== undefined && formData.rating !== null) {
      if (formData.rating < 0 || formData.rating > 10) {
        newErrors.rating = 'Rating must be between 0 and 10';
      }
    }

    if (formData.posterUrl && formData.posterUrl.length > 500) {
      newErrors.posterUrl = 'Poster URL cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);
      await movieService.updateMovie(movieId, formData);
      router.push('/');
    } catch (error) {
      console.error('Error updating movie:', error);
      alert('Failed to update movie. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-gray-50 py-8">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (!movie) {
    return null;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Edit Movie</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 ${
                    errors.title ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                  }`}
                  placeholder="Enter movie title"
                />
                {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
              </div>

              {/* Genre */}
              <div>
                <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-2">
                  Genre
                </label>
                <select
                  id="genre"
                  value={formData.genre || ''}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value || undefined })}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 bg-white ${
                    errors.genre ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                  }`}
                >
                  <option value="">Select a genre</option>
                  <option value="Action">Action</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Drama">Drama</option>
                  <option value="Horror">Horror</option>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Romance">Romance</option>
                  <option value="Thriller">Thriller</option>
                  <option value="Animation">Animation</option>
                  <option value="Documentary">Documentary</option>
                </select>
                {errors.genre && <p className="mt-1 text-sm text-red-500">{errors.genre}</p>}
              </div>

              {/* Rating */}
              <div>
                <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-2">
                  Rating (0-10)
                </label>
                <input
                  type="number"
                  id="rating"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.rating ?? ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    rating: e.target.value ? parseFloat(e.target.value) : undefined 
                  })}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 ${
                    errors.rating ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-purple-500'
                  }`}
                  placeholder="Enter rating (e.g., 8.5)"
                />
                {errors.rating && <p className="mt-1 text-sm text-red-500">{errors.rating}</p>}
              </div>

              {/* Poster Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Poster Image
                </label>
                <ImageUpload
                  value={formData.posterUrl || ''}
                  onChange={(url) => setFormData({ ...formData, posterUrl: url })}
                />
                {errors.posterUrl && <p className="mt-1 text-sm text-red-500">{errors.posterUrl}</p>}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave size={20} />
                      Save Changes
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed font-semibold"
                >
                  <FiX size={20} />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}

