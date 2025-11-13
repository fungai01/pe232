'use client';

import { useState } from 'react';
import { Movie } from '@/types/movie';
import Image from 'next/image';
import Link from 'next/link';
import { FiEdit2, FiTrash2, FiAlertTriangle, FiStar } from 'react-icons/fi';

interface MovieCardProps {
  movie: Movie;
  onDelete: (id: number) => void;
}

export default function MovieCard({ movie, onDelete }: MovieCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    onDelete(movie.id);
    setShowDeleteConfirm(false);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <Link href={`/movies/${movie.id}/edit`} className="block">
        <div className="relative h-64 w-full bg-gray-200 cursor-pointer">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              className="object-cover"
              unoptimized
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/400x600?text=No+Poster';
              }}
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-gradient-to-br from-purple-100 to-blue-100">
              <span className="text-purple-600 text-lg font-semibold">No Poster</span>
            </div>
          )}
          {movie.rating !== null && movie.rating !== undefined && (
            <div className="absolute top-2 right-2 bg-yellow-400 text-gray-900 px-2 py-1 rounded-md flex items-center gap-1 font-bold shadow-md">
              <FiStar size={16} />
              {movie.rating.toFixed(1)}
            </div>
          )}
        </div>

        <div className="p-4 cursor-pointer">
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
            {movie.title}
          </h3>
          {movie.genre && (
            <p className="text-sm text-purple-600 font-medium mb-2">
              {movie.genre}
            </p>
          )}
        </div>
      </Link>

      <div className="px-4 pb-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/movies/${movie.id}/edit`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
          >
            <FiEdit2 size={18} />
            Edit
          </Link>

          <button
            onClick={handleDelete}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            <FiTrash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-shrink-0">
                <FiAlertTriangle className="h-6 w-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Delete Movie
                </h3>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-600">
                Are you sure you want to delete <span className="font-semibold text-gray-900">&ldquo;{movie.title}&rdquo;</span>?
                This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
