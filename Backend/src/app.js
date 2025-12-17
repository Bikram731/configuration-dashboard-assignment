const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const configRoutes = require('./routes/configRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const limiter = require('./middleware/rateLimiter');
const setupSwagger = require('./config/swagger');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(limiter);

// Initialize Documentation
setupSwagger(app);

// Routes
app.use('/api/configurations', configRoutes);

// Error Handling Middleware (must be last)
app.use(errorHandler);

module.exports = app;