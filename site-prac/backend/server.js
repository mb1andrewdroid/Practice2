const express = require('express');
const cors = require('cors');
const path = require('path');
const authRouter = require('./auth');
const messagesRouter = require('./messages');
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/messages', messagesRouter);

// Serve frontend build (for prod)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log('DB path:', path.join(__dirname, 'db.sqlite'));
});

