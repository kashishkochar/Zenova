const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── Security & logging ──────────────────────────────────────────
app.use(helmet());
app.use(morgan('dev'));

// ── CORS — only allow the Next.js frontend ──────────────────────
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:8000', // set in .env/bff.env
];
app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (server-to-server, curl, etc.)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  methods: ['GET', 'POST'],
  credentials: true,
}));

// ── Body parsing ────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'zenova-bff' }));

// ── API routes ──────────────────────────────────────────────────
app.use('/api', routes);

// ── 404 ─────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

// ── Global error handler ────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
