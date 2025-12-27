import { useAppSelector } from '../store/hooks';
import RankedMovieCard from './RankedMovieCard';

export default function RankedMoviesSection() {
  const rankedMovies = useAppSelector((state) => state.movies.rankedMovies);
  const selectedRanks = useAppSelector((state) => state.movies.selectedRanks);

  return (
    <div className="flex-1 bg-gray-900 p-6 rounded-lg shadow-2xl">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">Top 10 Movies of 2025</h2>
        {/* <p className="text-gray-400">
          {selectedRanks.length > 0 
            ? `Select another movie to swap (${selectedRanks.length}/2 selected)`
            : 'Click two movies to swap their positions'}
        </p> */}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {rankedMovies.map((movie, index) => (
          <RankedMovieCard
            key={index}
            rank={index + 1}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}