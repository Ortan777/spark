// Import required modules
const express = require('express');
const fetch = require('node-fetch'); // Use node-fetch to call Google API from server
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.static('.')); // Serve static files like index.html, style.css, script.js

// === SECURE ENDPOINT 1: Get Firebase Config ===
// This endpoint sends the client-safe Firebase config
// to the frontend, so it's not hardcoded in script.js
app.get('/api/config', (req, res) => {
    const firebaseConfig = {
        apiKey: process.env.FIREBASE_API_KEY,
        authDomain: process.env.FIREBASE_AUTH_DOMAIN,
        projectId: process.env.FIREBASE_PROJECT_ID,
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.FIREBASE_APP_ID
    };
    res.json({ firebaseConfig });
});

// === SECURE ENDPOINT 2: Call Gemini API ===
// This endpoint receives the payload from script.js,
// adds the SECRET API key, and calls Google.
app.post('/api/gemini', async (req, res) => {
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    const GEMINI_MODEL = "gemini-2.5-flash-preview-09-2025"; // Or get from env
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    try {
        const geminiResponse = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body) // Pass through the payload from the client
        });

        if (!geminiResponse.ok) {
            throw new Error(`Google API error: ${geminiResponse.status}`);
        }

        const data = await geminiResponse.json();
        console.log('Full response from Google:', JSON.stringify(data, null, 2));
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        // Send the extracted text back to the client
        res.json({ text });

    } catch (error) {
        console.error('Error in /api/gemini:', error);
        res.status(500).json({ error: 'Failed to communicate with AI model.' });
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});