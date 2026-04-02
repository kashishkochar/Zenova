// All BFF endpoints consumed by the frontend.
// Next.js rewrites /api/* → BFF, so no absolute URL needed.

const API = {
  contact: '/api/contact',
  booking: '/api/booking',
  bookingSlots: '/api/booking/slots',
};

export default API;
