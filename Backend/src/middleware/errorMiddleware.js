const errorHandler = (err, req, res, next) => {
  // TO CHECK THE ERROR
  console.error(`[Error]: ${err.stack}`);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,
    // STACK TRACE 
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = errorHandler;