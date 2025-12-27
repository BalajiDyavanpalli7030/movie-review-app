import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Movie, RankedMovie } from '../types/movie';

interface MoviesState {
  rankedMovies: (RankedMovie | null)[];
  currentMovie: Movie | null;
  movieList: Movie[];
  selectedRanks: number[];
}

const initialState: MoviesState = {
  rankedMovies: Array(10).fill(null),
  currentMovie: null,
  movieList: [],
  selectedRanks: [],
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    addMovieToList: (state, action: PayloadAction<Movie>) => {
      state.movieList.push(action.payload);
    },
    
    setCurrentMovie: (state, action: PayloadAction<Movie | null>) => {
      state.currentMovie = action.payload;
    },
    
    addMovieToRank: (state, action: PayloadAction<{ movie: Movie; rank: number }>) => {
      const { movie, rank } = action.payload;
      state.rankedMovies[rank - 1] = { ...movie, rank };
      state.currentMovie = null;
    },
    
    removeMovieFromRank: (state, action: PayloadAction<number>) => {
      state.rankedMovies[action.payload - 1] = null;
    },
    
    swapRankedMovies: (state, action: PayloadAction<{ rank1: number; rank2: number }>) => {
      const { rank1, rank2 } = action.payload;
      const movie1 = state.rankedMovies[rank1 - 1];
      const movie2 = state.rankedMovies[rank2 - 1];
      
      if (movie1) movie1.rank = rank2;
      if (movie2) movie2.rank = rank1;
      
      state.rankedMovies[rank1 - 1] = movie2;
      state.rankedMovies[rank2 - 1] = movie1;
      state.selectedRanks = [];
    },
    
    toggleRankSelection: (state, action: PayloadAction<number>) => {
      const rank = action.payload;
      const index = state.selectedRanks.indexOf(rank);
      
      if (index > -1) {
        state.selectedRanks.splice(index, 1);
      } else {
        if (state.selectedRanks.length < 2) {
          state.selectedRanks.push(rank);
        }
      }
      
      // Auto-swap when two ranks are selected
      if (state.selectedRanks.length === 2) {
        const [rank1, rank2] = state.selectedRanks;
        const movie1 = state.rankedMovies[rank1 - 1];
        const movie2 = state.rankedMovies[rank2 - 1];
        
        if (movie1) movie1.rank = rank2;
        if (movie2) movie2.rank = rank1;
        
        state.rankedMovies[rank1 - 1] = movie2;
        state.rankedMovies[rank2 - 1] = movie1;
        state.selectedRanks = [];
      }
    },
    
    clearRankSelection: (state) => {
      state.selectedRanks = [];
    },
    
    removeMovieFromList: (state, action: PayloadAction<string>) => {
      state.movieList = state.movieList.filter(movie => movie.id !== action.payload);
    },
  },
});

export const {
  addMovieToList,
  setCurrentMovie,
  addMovieToRank,
  removeMovieFromRank,
  swapRankedMovies,
  toggleRankSelection,
  clearRankSelection,
  removeMovieFromList,
} = moviesSlice.actions;

export default moviesSlice.reducer;