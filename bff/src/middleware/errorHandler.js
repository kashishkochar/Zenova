// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  if (status >= 500) {
    console.error('[BFF Error]', err);
  }

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
