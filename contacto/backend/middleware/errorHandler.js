export function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
}

export function errorHandler(err, req, res, next) {
  let status  = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  if (err.name === 'CastError')       { status = 404; message = 'Resource not found.'; }
  if (err.name === 'ValidationError') { status = 400; message = Object.values(err.errors).map(e => e.message).join('. '); }
  if (err.code === 11000)             { status = 400; message = `${Object.keys(err.keyValue)[0]} already exists.`; }
  if (err.name === 'JsonWebTokenError') { status = 401; message = 'Invalid token.'; }
  if (err.name === 'TokenExpiredError') { status = 401; message = 'Token expired.'; }
  if (err.code === 'LIMIT_FILE_SIZE')   { status = 400; message = 'File too large. Max 5MB allowed.'; }

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}