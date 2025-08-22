const express = require('express');
const app = express();
const expressSession = require('express-session');

// Configure session middleware
const sessionOptions = { secret: 'This is a secret', resave: false, saveUninitialized: false };
app.use(expressSession(sessionOptions)); // Middleware to use express-session

// Track number of visits and store last visit timestamp
app.get('/viewcount', (req, res) => {
    if (req.session.count) {
        req.session.count++;
    } else {
        req.session.count = 1;
    }
    const now = new Date().toLocaleString();
    req.session.lastVisit = now;
    res.send(`You have visited this page ${req.session.count} time(s). Last visit: ${req.session.lastVisit}`);

});

// Register a user by storing username in the session
app.get('/register', (req, res) => {
    const { username = 'Anonymous' } = req.query;
    req.session.username = username;
    res.send(`User "${username}" registered successfully. Go to /greet to see your greeting.`);
});

// Greet the registered user (requires session data)
app.get('/greet', (req, res) => {
    const { username } = req.session;
    if (!username) {
        return res.send("No user found. Please register first at /register?username=YourName");
    }
    res.send(`Hello, ${username}! You are now logged in with an active session.`);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000!');
});