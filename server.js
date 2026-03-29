const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // Use environment port for hosting services

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Database setup
const db = new sqlite3.Database('web_nexus.db', (err) => {
  if (err) console.error('Database error:', err);
  else console.log('Connected to SQLite database');
});

// Create tables
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Website requests table
  db.run(`
    CREATE TABLE IF NOT EXISTS website_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_name TEXT NOT NULL,
      user_email TEXT NOT NULL,
      website_type TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      delivery_date DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Pre-made purchases table
  db.run(`
    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_email TEXT NOT NULL,
      website_name TEXT NOT NULL,
      price REAL NOT NULL,
      status TEXT DEFAULT 'completed',
      purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  console.log('Database tables initialized');
});

// Routes

// Sign Up
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, hashedPassword],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ success: false, message: 'Email already registered' });
        }
        return res.status(500).json({ success: false, message: 'Error during sign up' });
      }
      res.json({ success: true, message: 'Sign up successful! Please log in.', userId: this.lastID });
    }
  );
});

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const passwordMatch = bcrypt.compareSync(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.json({ 
      success: true, 
      message: 'Login successful!', 
      user: { id: user.id, name: user.name, email: user.email }
    });
  });
});

// Submit custom website request
app.post('/api/request', (req, res) => {
  const { name, email, description } = req.body;

  if (!name || !email || !description) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);

  db.run(
    'INSERT INTO website_requests (user_name, user_email, website_type, description, delivery_date) VALUES (?, ?, ?, ?, ?)',
    [name, email, 'custom', description, deliveryDate.toISOString().split('T')[0]],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: 'Error submitting request' });
      }
      res.json({ 
        success: true, 
        message: `Your request has been received! Delivery date: ${deliveryDate.toDateString()}`,
        requestId: this.lastID,
        deliveryDate: deliveryDate.toDateString()
      });
    }
  );
});

// Get all custom requests (for admin)
app.get('/api/requests', (req, res) => {
  db.all('SELECT * FROM website_requests ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });
    res.json({ success: true, requests: rows });
  });
});

// Purchase pre-made website
app.post('/api/purchase', (req, res) => {
  const { email, website_name, price } = req.body;

  if (!email || !website_name || !price) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  db.run(
    'INSERT INTO purchases (user_email, website_name, price) VALUES (?, ?, ?)',
    [email, website_name, price],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: 'Error processing purchase' });
      }
      res.json({ 
        success: true, 
        message: `Purchase successful! Your ${website_name} is ready to download.`,
        purchaseId: this.lastID
      });
    }
  );
});

// Get purchases (for user history)
app.get('/api/purchases/:email', (req, res) => {
  const { email } = req.params;
  db.all('SELECT * FROM purchases WHERE user_email = ? ORDER BY purchased_at DESC', [email], (err, rows) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });
    res.json({ success: true, purchases: rows });
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, '0.0.0.0', () => {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  let localIP = 'localhost';
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        localIP = iface.address;
        break;
      }
    }
  }
  
  console.log(`Web-Nexus server running on http://localhost:${PORT}`);
  console.log(`Access from other devices: http://${localIP}:${PORT}`);
});
