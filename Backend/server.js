require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

// Connect to database before starting the server
connectDB();

const PORT = process.env.PORT || 8080;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Handle server startup errors (e.g. port already in use)
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use.`);
    process.exit(1);
  } else {
    console.error('Server error:', error.message);
  }
});

// Safety net for unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  // Close server and exit to prevent unstable state
  server.close(() => process.exit(1));
});