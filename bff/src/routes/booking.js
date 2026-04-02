const router = require('express').Router();

// POST /api/booking
// Stub — wire up a calendar API (Calendly, Google Calendar, etc.) here
// when you're ready to offer self-serve booking.
router.post('/', async (req, res, next) => {
  try {
    // TODO: integrate calendar/booking service
    return res.status(200).json({
      success: true,
      message: 'Booking request received. (Integration coming soon.)',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/booking/slots
// Stub — return available time slots from the calendar service
router.get('/slots', async (_req, res, next) => {
  try {
    // TODO: fetch real slots from calendar API
    return res.status(200).json({ slots: [] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
