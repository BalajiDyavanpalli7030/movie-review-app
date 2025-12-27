import { DndContext, DragOverlay, type DragEndEvent, type DragStartEvent } from '@dnd-kit/core';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { addMovieToRank } from './store/moviesSlice';
import RankedMoviesSection from './components/RankedMoviesSection';
import CurrentMovieSection from './components/CurrentMovieSection';
import MovieListSection from './components/MovieListSection';
import type { Movie } from './types/movie';

function App() {
  const dispatch = useAppDispatch();
  const currentMovie = useAppSelector((state) => state.movies.currentMovie);
  const [activeMovie, setActiveMovie] = useState<Movie | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.movie) {
      setActiveMovie(active.data.current.movie);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveMovie(null);

    if (!over) return;

    const movie = active.data.current?.movie as Movie;
    const targetRank = over.data.current?.rank as number;

    if (movie && targetRank) {
      dispatch(addMovieToRank({ movie, rank: targetRank }));
    }
  };

  const handleDragCancel = () => {
    setActiveMovie(null);
  };

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-6">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-8xl font-bold text-white mb-2 animate-fade-in">
            🎬 My Best Movies of 2025
          </h1>
          {/* <p className="text-gray-300 text-lg animate-slide-up">
            Create your Top 10 Movies of 2025
          </p> */}
        </header>

        {/* Main Layout */}
        <div className="flex gap-6 max-w-[1800px] mx-auto">
          {/* Left Section - Ranked Movies */}
          <div className="flex-1">
            <RankedMoviesSection />
          </div>

          {/* Middle Section - Current Movie */}
          <CurrentMovieSection />

          {/* Right Section - Movie List */}
          <MovieListSection />
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-400 text-sm">
          {/* <p>Drag movies to rank them • Click two ranked movies to swap positions</p> */}
        </footer>
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeMovie ? (
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-4 w-64 shadow-2xl opacity-90 rotate-3 scale-110">
            <div className="bg-white/10 rounded-lg h-32 flex items-center justify-center mb-2">
              {activeMovie.imageUrl ? (
                <img 
                  src={activeMovie.imageUrl} 
                  alt={activeMovie.name} 
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-5xl">🎬</div>
              )}
            </div>
            <p className="text-white font-semibold text-center truncate">
              {activeMovie.name}
            </p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default App;
