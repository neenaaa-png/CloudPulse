const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = 'An unexpected error occurred.';
  let errors;

  if (err.name === 'ValidationError' && err.errors) {
    statusCode = 400;
    message = 'Validation failed.';
    errors = Object.values(err.errors).map(
      (error) => error.message
    );
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier format.';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate value provided.';
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Request body contains invalid JSON.';
  } else if (err.statusCode === 400 || err.statusCode === 404) {
    message = err.message;
  } else {
    statusCode = 500;
    message = 'Internal server error.';
    console.error('Unexpected server error.');
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors })
  });
};

module.exports = errorHandler;