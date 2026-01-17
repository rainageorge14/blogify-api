const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
	res.json({ status: 'ok', message: 'Blogify API running' });
});

app.get('/posts', (req, res) => {
	res.json({ posts: [ { id: 1, title: 'Hello World', body: 'This is a sample post.' } ] });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	// eslint-disable-next-line no-console
	console.log(`Blogify API listening on port ${PORT}`);
});
