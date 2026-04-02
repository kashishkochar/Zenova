const router = require('express').Router();
const contactRouter = require('./contact');
const bookingRouter = require('./booking');

router.use('/contact', contactRouter);
router.use('/booking', bookingRouter);

module.exports = router;
