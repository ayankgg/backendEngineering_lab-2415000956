const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));



app.get('/', (req, res) => {
  if (!req.session.username || !req.session.post) {
    return res.status(401).send('Please login first');
    
  }
  res.send('Student Exam Portal Home');
});


app.post('/login', (req, res) => {
  const { username, post } = req.body;
  if (!username || !post) {
    return res.status(400).send('username and role are required');
    
  }
  req.session.username = username;
  req.session.post = post;
  res.cookie('lastLoginPost', post, { maxAge: 1000 * 60 * 60 });
  res.send(`Login successful as ${post}`);
});


app.get('/dashboard', (req, res) => {
  if (!req.session.username || !req.session.post) {
    return res.status(401).send('Please login first');
    

  }
  res.send(`Welcome ${req.session.username} you are logged in as ${req.session.post}`);
});




app.get('/admin', (req, res) => {
  if (!req.session.username || !req.session.post) {
    return res.status(401).send('Please login first');

  }
  if (req.session.post !== 'admin') {
    return res.status(403).send('Access denied');
  }
  res.send('Welcome to admin panel');
});


app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid');
    res.clearCookie('lastLoginPost');
    if (err) return res.status(500).send('Logout failed');
    res.send('Logout success');
    //yahan pr bhi hum login page pr redirect kar skte h

  });
});

app.listen(3000, () => console.log('http://localhost:3000'));