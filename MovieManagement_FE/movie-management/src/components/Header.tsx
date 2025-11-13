'use client';

import Link from 'next/link';
import { FiPlus, FiFilm } from 'react-icons/fi';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <FiFilm className="text-white" size={32} />
            <h1 className="text-2xl font-bold text-white">
              Movie Management
            </h1>
          </Link>

          <Link
            href="/movies/create"
            className="flex items-center gap-2 px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg font-semibold"
          >
            <FiPlus size={20} />
            Add Movie
          </Link>
        </div>
      </div>
    </header>
  );
}
