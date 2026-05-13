import { createSlice } from '@reduxjs/toolkit';
import axiosClient from '../../utils/axiosClient';

const initialState = {
  movies: [],
  currentMovie: null,
  loading: false,
  error: null,
};

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    fetchMoviesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMoviesSuccess: (state, action) => {
      state.loading = false;
      state.movies = action.payload;
    },
    fetchMoviesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentMovie: (state, action) => {
      state.currentMovie = action.payload;
    },
    clearMovieError: (state) => {
      state.error = null;
    }
  },
});

export const { fetchMoviesStart, fetchMoviesSuccess, fetchMoviesFailure, setCurrentMovie, clearMovieError } = movieSlice.actions;

export const fetchMovies = () => async (dispatch) => {
  dispatch(fetchMoviesStart());
  try {
    const response = await axiosClient.get('/movies');
    dispatch(fetchMoviesSuccess(response.data));
  } catch (error) {
    dispatch(fetchMoviesFailure(error.response?.data?.message || 'Failed to fetch movies'));
  }
};

export const fetchMovieById = (id) => async (dispatch) => {
  dispatch(fetchMoviesStart());
  try {
    const response = await axiosClient.get(`/movies/${id}`);
    dispatch(setCurrentMovie(response.data));
  } catch (error) {
    dispatch(fetchMoviesFailure(error.response?.data?.message || 'Failed to fetch movie'));
  }
};

export default movieSlice.reducer;
