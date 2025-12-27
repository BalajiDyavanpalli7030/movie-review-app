import { useDroppable } from '@dnd-kit/core';
import type { RankedMovie } from '../types/movie';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleRankSelection, removeMovieFromRank } from '../store/moviesSlice';

interface RankedMovieCardProps {
  rank: number;
  movie: RankedMovie | null;
}

export default function RankedMovieCard({ rank, movie }: RankedMovieCardProps) {
  const dispatch = useAppDispatch();
  const selectedRanks = useAppSelector((state) => state.movies.selectedRanks);
  const isSelected = selectedRanks.includes(rank);
  
  const { setNodeRef, isOver } = useDroppable({
    id: `rank-${rank}`,
    data: { rank },
  });

  const handleCardClick = () => {
    if (movie) {
      dispatch(toggleRankSelection(rank));
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(removeMovieFromRank(rank));
  };

  return (
    <div
      ref={setNodeRef}
      onClick={handleCardClick}
      className={`
        relative h-48 rounded-lg border-2 transition-all duration-300 cursor-pointer
        ${movie ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gray-800 border-dashed'}
        ${isSelected ? 'ring-4 ring-yellow-400 scale-105' : 'border-gray-600'}
        ${isOver ? 'ring-4 ring-blue-400 scale-105' : ''}
        hover:scale-105 hover:shadow-xl
        animate-scale-in
      `}
    >
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-xl shadow-lg z-10 animate-bounce-subtle">
        {rank}
      </div>

      {movie ? (
        <div className="h-full p-4 flex flex-col justify-between">
          {/* Remove Button */}
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors z-10"
          >
            ×
          </button>

          {/* Movie Image Placeholder */}
          <div className="flex-1 bg-white/10 rounded-lg flex items-center justify-center mb-3 overflow-hidden">
            {movie.imageUrl ? (
              <img src={movie.imageUrl} alt={movie.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-6xl">🎬</div>
            )}
          </div>

          {/* Movie Name */}
          <div className="text-white font-semibold text-center truncate px-2">
            {movie.name}
          </div>
        </div>
      ) : (
        <div className="h-full flex items-center justify-center text-gray-500">
          <div className="text-center">
            <div className="text-4xl mb-2">+</div>
            {/* <div className="text-sm">Drop movie here</div> */}
          </div>
        </div>
      )}

      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute inset-0 bg-yellow-400/20 rounded-lg pointer-events-none animate-pulse" />
      )}
    </div>
  );
}