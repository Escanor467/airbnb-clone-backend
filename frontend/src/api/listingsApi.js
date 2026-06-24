import api from './axiosClient';

export const fetchListings = async (filters = {}) => {
  const params = {};

  if (filters.city) params.city = filters.city;
  if (filters.checkIn) params.checkIn = filters.checkIn;
  if (filters.checkOut) params.checkOut = filters.checkOut;
  if (filters.guests) params.guests = filters.guests;

  const { data } = await api.get('/listings', { params });
  return data;
};

export const fetchListingById = async (id) => {
  const { data } = await api.get(`/listings/${id}`);
  return data;
};

export const createListing = async (formData) => {
  const { data } = await api.post('/listings', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
};
