import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setCurrentMovie } from '../store/moviesSlice';

export default function CurrentMovieSection() {
  const currentMovie = useAppSelector((state) => state.movies.currentMovie);
  const dispatch = useAppDispatch();

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'current-movie',
    data: { movie: currentMovie },
    disabled: !currentMovie,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  const handleClear = () => {
    dispatch(setCurrentMovie(null));
  };

  return (
    <div className="w-80 bg-gray-900 p-6 rounded-lg shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4">Current Movie</h2>
      
      <div className="relative">
        {currentMovie ? (
          <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={`
              bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 cursor-move
              transition-all duration-300 hover:scale-105 hover:shadow-2xl
              ${isDragging ? 'opacity-50 scale-110 rotate-3' : ''}
              animate-scale-in
            `}
          >
            {/* Drag Indicator */}
            <div className="absolute top-2 right-2 text-white/50 text-xs">
              ⋮⋮
            </div>

            {/* Movie Image Placeholder */}
            <div className="bg-white/10 rounded-lg h-64 flex items-center justify-center mb-4 overflow-hidden">
              {currentMovie.imageUrl ? (
                <img 
                  src={currentMovie.imageUrl} 
                  alt={currentMovie.name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-8xl">🎬</div>
              )}
            </div>

            {/* Movie Name */}
            <h3 className="text-white font-bold text-xl text-center mb-4">
              {currentMovie.name}
            </h3>

            {/* Clear Button */}
            {/* <button
              onClick={handleClear}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
            >
              Clear
            </button> */}

            {/* Drag Instruction */}
            {/* <p className="text-white/70 text-sm text-center mt-3">
              Drag to a rank position
            </p> */}
          </div>
        ) : (
          <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-6 h-96 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-4">📽️</div>
              <p className="text-lg">No movie selected</p>
              <p className="text-sm mt-2">Select from the list</p>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      {/* <div className="mt-6 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-white font-semibold mb-2">How to use:</h3>
        <ul className="text-gray-400 text-sm space-y-1">
          <li>• Select a movie from the list</li>
          <li>• Drag it to a rank position</li>
          <li>• Click two ranked movies to swap</li>
        </ul>
      </div> */}
    </div>
  );
}