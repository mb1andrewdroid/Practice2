const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Register - no ALTER (let db.js handle)
router.post('/register', async (req, res) => {
  const { email, password, name, role = 'student' } = req.body;
  try {
    const hashedPw = await bcrypt.hash(password, 12);
    db.run(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, hashedPw, name, role],
      function(err) {
        if (err) return res.status(400).json({ error: err.message });
        const token = jwt.sign({ userId: this.lastID, role }, JWT_SECRET);
        res.json({ token, user: { id: this.lastID, email, name, role } });
      }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err || !user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  });
});

// Tutors
router.get('/tutors', (req, res) => {
  let query = 'SELECT * FROM tutors';
  let params = [];
  const { subject, city, minPrice, maxPrice, minRating } = req.query;
  let conditions = [];
  if (subject) { conditions.push('subjects LIKE ?'); params.push(`%${subject}%`); }
  if (city) { conditions.push('city LIKE ?'); params.push(`%${city}%`); }
  if (minPrice) { conditions.push('rate >= ?'); params.push(parseInt(minPrice)); }
  if (maxPrice) { conditions.push('rate <= ?'); params.push(parseInt(maxPrice)); }
  if (minRating) { conditions.push('rating >= ?'); params.push(parseFloat(minRating)); }
  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY rating DESC';
  db.all(query, params, (err, tutors) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(tutors);
  });
});

router.get('/tutor/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM tutors WHERE id = ?', [id], (err, tutor) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });
    res.json(tutor);
  });
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = decoded;
    next();
  });
};

// Profile endpoints
router.get('/profile', authenticateToken, (req, res) => {
  db.get('SELECT id, email, name, role, bio, subjects, rate, city FROM users WHERE id = ?', [req.user.userId], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  });
});

router.put('/profile', authenticateToken, (req, res) => {
  const { name, email, bio, subjects, rate, city } = req.body;
  db.run('UPDATE users SET name = ?, email = ?, bio = ?, subjects = ?, rate = ?, city = ? WHERE id = ?', 
    [name, email, bio, subjects, rate, city, req.user.userId],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: 'Profile updated', changes: this.changes });
    }
  );
});

module.exports = router;

