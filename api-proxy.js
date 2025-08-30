// Simple proxy server for Infomaniak API to handle CORS
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Proxy endpoint
app.post('/api/chat', async (req, res) => {
    try {
        console.log('Received request from client');
        
        const response = await fetch('https://api.infomaniak.com/1/ai/104851/openai/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer ju-maKa4EZqlxycdwxF8r77__4DE3loeBtcsSNazF5q3Mr6IHOmvX2F7anihIXMvVOA0bDrKj914No80',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        
        if (!response.ok) {
            console.error('API Error:', data);
            return res.status(response.status).json(data);
        }
        
        console.log('API Response successful');
        res.json(data);
        
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
    console.log('Use http://localhost:3001/api/chat for API requests');
});