const express = require('express');
const app = express();
const PORT = 3000;

// Import post router
const postRouter = require('./routes/posts.routes');

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the Blogify API!');
});

// Mount post router
app.use('/api/v1/posts', postRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
