const express = require('express');
const cors = require('cors');

const mainRouter = require('./routes');
const errorHandler = require('./middleware/error.middleware');

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Mount Master Router
app.use('/api/v1', mainRouter);

// Centralized Error Handler
app.use(errorHandler);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
