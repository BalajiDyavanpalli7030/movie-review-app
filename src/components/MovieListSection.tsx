import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addMovieToList, setCurrentMovie, removeMovieFromList } from '../store/moviesSlice';
import AddMovieModal from './AddMovieModal';
import type { Movie } from '../types/movie';

export default function MovieListSection() {
  const movieList = useAppSelector((state) => state.movies.movieList);
  const currentMovie = useAppSelector((state) => state.movies.currentMovie);
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMovie = (name: string, imageUrl?: string) => {
    const newMovie: Movie = {
      id: Date.now().toString(),
      name,
      imageUrl,
    };
    dispatch(addMovieToList(newMovie));
  };

  const handleSelectMovie = (movie: Movie) => {
    dispatch(setCurrentMovie(movie));
  };

  const handleRemoveMovie = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(removeMovieFromList(id));
  };

  return (
    <>
      <div className="w-80 bg-gray-900 p-6 rounded-lg shadow-2xl flex flex-col max-h-screen">
        <div className="">
          <h2 className="text-2xl font-bold text-white mb-4">Movie List</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-gradient-to-r from-green-500 opacity-0 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
          >
            + Add New Movie
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-5 gap-5">
          {movieList.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <div className="text-5xl mb-3">🎥</div>
              <p>No movies yet</p>
              <p className="text-sm mt-2">Click "Add New Movie" to start</p>
            </div>
          ) : (
            movieList.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleSelectMovie(movie)}
                className={`
                  relative bg-gradient-to-r from-indigo-500 to-purple-500 p-4 rounded-lg cursor-pointer
                  transition-all duration-300 hover:scale-105 hover:shadow-xl
                  ${currentMovie?.id === movie.id ? 'ring-4 ring-yellow-400 scale-105' : ''}
                  animate-slide-up
                `}
              >
                {/* Remove Button */}
                <button
                  onClick={(e) => handleRemoveMovie(movie.id, e)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors z-10"
                >
                  ×
                </button>

                {/* Movie Image */}
                <div className="bg-white/10 rounded-lg flex items-center justify-center mb-3 overflow-hidden">
                  {movie.imageUrl ? (
                    <img 
                      src={movie.imageUrl} 
                      alt={movie.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-5xl">🎬</div>
                  )}
                </div>

                {/* Movie Name */}
                <h3 className="text-white font-semibold text-center truncate">
                  {movie.name}
                </h3>

                {/* Selected Indicator */}
                {currentMovie?.id === movie.id && (
                  <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-bold">
                    Selected
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-gray-400 text-sm text-center">
            Total Movies: {movieList.length}
          </p>
        </div>
      </div>

      <AddMovieModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddMovie}
      />
    </>
  );
}