const express = require('express');
const router = express.Router();
const db = require('./db');

// Middleware for auth (reuse from auth.js or simple check)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Token required' });
  }
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// GET /api/messages/tutor/:tutorId - get messages for chat
router.get('/tutor/:tutorId', authenticateToken, (req, res) => {
  const { tutorId } = req.params;
  const userId = req.user.userId;

db.all(`
    SELECT * FROM messages 
    WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = 0 AND tutor_id = ? AND receiver_id = ?) 
    ORDER BY created_at ASC
  `, [userId, 0, tutorId, userId], (err, messages) => {

    if (err) return res.status(500).json({ error: err.message });
    res.json(messages);
  });
});

// POST /api/messages/tutor/:tutorId - send message
router.post('/tutor/:tutorId', authenticateToken, (req, res) => {
  const { tutorId } = req.params;
  const userId = req.user.userId;
  const { content } = req.body;

  if (!content || content.trim().length < 1) {
    return res.status(400).json({ error: 'Message too short' });
  }

  db.run(
    'INSERT INTO messages (sender_id, receiver_id, tutor_id, content, created_at) VALUES (?, ?, ?, ?, ?)',
    [userId, 0, tutorId, content, new Date().toISOString()],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      
      // Send user message
      const userMsg = {
        id: this.lastID,
        sender_id: userId,
        tutor_id: tutorId,
        content,
        created_at: new Date().toISOString()
      };

      // Simulate tutor auto-reply
      const replies = [
        'Спасибо за сообщение! Обсудим детали?',
        'Отлично! Какой у вас уровень знаний?',
        'Предлагаю первую консультацию бесплатно.',
        'Когда вам удобно начать занятия?',
        'Расскажите подробнее о ваших целях.'
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];

      setTimeout(() => {
        db.run(
          'INSERT INTO messages (sender_id, receiver_id, tutor_id, content, created_at) VALUES (?, ?, ?, ?, ?)',
          [0, userId, tutorId, reply, new Date().toISOString()],
          function(err) {
            if (err) console.error('Auto-reply error:', err);
          }
        );
      }, 1500);

      res.json(userMsg);
    }
  );
});

module.exports = router;

