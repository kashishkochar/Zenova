import { apiClient } from './client';
import API from '../config/api';

export async function submitBooking(bookingData) {
  return apiClient.post(API.booking, bookingData);
}

export async function fetchBookingSlots() {
  return apiClient.get(API.bookingSlots);
}
