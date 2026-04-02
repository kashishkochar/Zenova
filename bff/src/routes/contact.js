const router = require('express').Router();

// POST /api/contact
// Receives enquiry form data, sends a WhatsApp notification via CallMeBot,
// and returns a success response to the frontend.
// Swap the notification transport here (email, SMS, CRM) as the business grows.
router.post('/', async (req, res, next) => {
  try {
    const { name, phone, email, subject, grade, sessionType, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' });
    }

    await notifyViaWhatsApp({ name, phone, email, subject, grade, sessionType, message });

    return res.status(200).json({
      success: true,
      message: 'Enquiry received. Nisha will reach out within 24 hours.',
    });
  } catch (err) {
    next(err);
  }
});

// ── WhatsApp notification via CallMeBot ─────────────────────────────────────
// Credentials are loaded from .env — never exposed to the browser.
async function notifyViaWhatsApp(data) {
  const { CALLMEBOT_PHONE, CALLMEBOT_APIKEY } = process.env;

  // If credentials are not configured, skip silently in development.
  if (!CALLMEBOT_PHONE || !CALLMEBOT_APIKEY) {
    console.warn('[BFF] WhatsApp credentials not set — skipping notification.');
    return;
  }

  const lines = [
    '📚 *New Zenova Enquiry!*',
    '',
    `👤 *Name:* ${data.name}`,
    `📱 *Phone:* ${data.phone}`,
    `📧 *Email:* ${data.email || 'Not provided'}`,
    `📐 *Subject:* ${data.subject || 'Not specified'}`,
    `🎒 *Class:* ${data.grade || 'Not specified'}`,
    `📋 *Session:* ${data.sessionType || 'Not specified'}`,
    `💬 *Message:* ${data.message || 'No message'}`,
    '',
    '_Sent from Zenova website_',
  ];

  const text = encodeURIComponent(lines.join('\n'));
  const url = `https://api.callmebot.com/whatsapp.php?phone=${CALLMEBOT_PHONE}&text=${text}&apikey=${CALLMEBOT_APIKEY}`;

  await fetch(url); // Node 18+ built-in fetch
}

module.exports = router;
