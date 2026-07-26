import logger from '../utils/logger.js';
import ApiError from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.name = err.name;
  
  // Log error
  logger.error(err);

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    error = ApiError.badRequest('Invalid resource ID');
  }

  // Mongoose ValidationError
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => val.message);
    error = ApiError.badRequest('Validation Error', errors);
  }

  // MongoDB duplicate key error (code 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = ApiError.conflict(`Duplicate value entered for ${field} field`);
  }

  // JWT TokenExpiredError
  if (err.name === 'TokenExpiredError') {
    error = ApiError.unauthorized('Token has expired');
  }

  // JWT JsonWebTokenError
  if (err.name === 'JsonWebTokenError') {
    error = ApiError.unauthorized('Invalid token');
  }

  // Stripe errors (simple check for type)
  if (err.type && err.type.startsWith('Stripe')) {
    error = new ApiError(err.message, err.statusCode || 400);
  }

  // Multer errors
  if (err.name === 'MulterError') {
    error = ApiError.badRequest(err.message);
  }

  const statusCode = error.statusCode || err.statusCode || 500;
  const status = error.status || 'error';
  const message = error.isOperational ? error.message : 'Internal server error';

  res.status(statusCode).json({
    success: false,
    status,
    message,
    errors: error.errors || [],
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export const notFoundHandler = (req, res, next) => {
  const err = ApiError.notFound(`Route ${req.originalUrl} not found`);
  next(err);
};
