import { useQuery } from '@tanstack/react-query';
import { fetchBookingSlots } from '../api/booking';

// Fetches available booking slots from the BFF.
// Results are cached — won't re-fetch on every render.
export function useBookingSlots() {
  return useQuery({
    queryKey: ['booking-slots'],
    queryFn: fetchBookingSlots,
    staleTime: 5 * 60 * 1000, // treat slots as fresh for 5 minutes
  });
}
