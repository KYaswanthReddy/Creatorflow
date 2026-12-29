export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  console.error('[api:error]', error);
  const status = error.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? 'Internal server error' : error.message,
  });
}
