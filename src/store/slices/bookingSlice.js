import { createSlice } from '@reduxjs/toolkit';
import axiosClient from '../../utils/axiosClient';

const initialState = {
  userBookings: [],
  currentBooking: null,
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    fetchBookingsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchBookingsSuccess: (state, action) => {
      state.loading = false;
      state.userBookings = action.payload;
    },
    fetchBookingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    createBookingStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createBookingSuccess: (state, action) => {
      state.loading = false;
      state.currentBooking = action.payload;
      state.userBookings.push(action.payload);
    },
    createBookingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    cancelBookingSuccess: (state, action) => {
      state.loading = false;
      state.userBookings = state.userBookings.map(b =>
        b._id === action.payload._id ? action.payload : b
      );
    },
    clearBookingError: (state) => {
      state.error = null;
    }
  },
});

export const {
  fetchBookingsStart, fetchBookingsSuccess, fetchBookingsFailure,
  createBookingStart, createBookingSuccess, createBookingFailure,
  cancelBookingSuccess, clearBookingError
} = bookingSlice.actions;

export const fetchUserBookings = () => async (dispatch) => {
  dispatch(fetchBookingsStart());
  try {
    const response = await axiosClient.get('/tickets/my-bookings');
    dispatch(fetchBookingsSuccess(response.data));
  } catch (error) {
    dispatch(fetchBookingsFailure(error.response?.data?.message || 'Failed to fetch bookings'));
  }
};

export const createBooking = (bookingData) => async (dispatch) => {
  dispatch(createBookingStart());
  try {
    const response = await axiosClient.post('/tickets', bookingData);
    dispatch(createBookingSuccess(response.data));
    return response.data;
  } catch (error) {
    dispatch(createBookingFailure(error.response?.data?.message || 'Failed to create booking'));
    throw error;
  }
};

export const cancelBooking = (id) => async (dispatch) => {
  dispatch(fetchBookingsStart());
  try {
    const response = await axiosClient.post(`/tickets/${id}/cancel`);
    dispatch(cancelBookingSuccess(response.data.booking));
  } catch (error) {
    dispatch(fetchBookingsFailure(error.response?.data?.message || 'Failed to cancel booking'));
  }
};

export default bookingSlice.reducer;
