// Single source of truth for all BFF route paths.
// Import this anywhere in the BFF to avoid hardcoded strings.

const ENDPOINTS = {
  health: '/health',
  contact: '/api/contact',
  booking: '/api/booking',
  bookingSlots: '/api/booking/slots',
};

module.exports = ENDPOINTS;
