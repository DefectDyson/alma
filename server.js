const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins
app.use(cors());

// WICHTIG: Explizite Routen MÜSSEN VOR static middleware kommen!

// Explicit route for root - always serve selector.html as landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'selector.html'));
});

// Explicit routes for each HTML variant
app.get('/original', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/editorial', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-bw.html'));
});

app.get('/vibrant', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-vibrant.html'));
});

app.get('/minimal', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-minimal.html'));
});

// Direct access to HTML files
app.get('/selector.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'selector.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index-bw.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-bw.html'));
});

app.get('/index-vibrant.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-vibrant.html'));
});

app.get('/index-minimal.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-minimal.html'));
});

// Serve static files NACH den expliziten Routen!
// Aber ohne index option, damit index.html nicht automatisch serviert wird
app.use(express.static(path.join(__dirname), {
    index: false // WICHTIG: Verhindert dass index.html automatisch serviert wird
}));

// Fallback for any other routes - serve selector.html 
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'selector.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} to view the site`);
    console.log(`Selector is the landing page at /`);
});