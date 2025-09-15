// api/index.js
const express = require('express');
const app = express();

app.use(express.json()); // Middleware untuk parse JSON body

// Contoh route sederhana
app.get('/', (req, res) => {
  res.json({ message: 'Hello from Express on Vercel!' });
});

// Contoh route lain dengan param
app.get('/hello/:name', (req, res) => {
  res.json({ greeting: `Hello, ${req.params.name}!` });
});

module.exports = app;

// app.listen(3000, () => {
//   console.log('Server is running on port 3000');
// });