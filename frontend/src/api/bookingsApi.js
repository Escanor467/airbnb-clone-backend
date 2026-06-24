import api from './axiosClient';

export const createBooking = async (bookingData) => {
  const { data } = await api.post('/bookings', bookingData);
  return data;
};

export const fetchMyBookings = async () => {
  const { data } = await api.get('/bookings/me');
  return data;
};
