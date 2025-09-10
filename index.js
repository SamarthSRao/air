// index.js
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const axios = require('axios');

const app = express();

// connect to mongodb
mongoose.connect('mongodb://localhost/ninja-go')
  .then(() => {
    console.log('Connected to MongoDB successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    console.log('Server will continue without MongoDB...');
  });
mongoose.Promise = global.Promise;

app.use(express.static('public'));
app.use(bodyParser.json());


// Main API routes for ninjas
app.use('/api', require('./routes/api'));

// User Activity API routes
const userActivityRoutes = require('./routes/userActivityApi');
app.use('/user-api', userActivityRoutes);


// -------------------------------------------------------------
// NEW CODE: Route to fetch weather forecast data
// -------------------------------------------------------------
app.get('/api/weather', async (req, res, next) => {
    // You can move the entire URL here, or extract parts from the query
    const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=2d23a3373cb04bc7848200854252108 &q=Bengaluru&days=7`;

    try {
        const response = await axios.get(apiUrl);
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// -------------------------------------------------------------
// NEW CODE: Route to fetch current temperature for any city
// -------------------------------------------------------------
app.get('/api/temperature', async (req, res, next) => {
    const city = req.query.city || 'Bengaluru';
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=2d23a3373cb04bc7848200854252108&q=${city}`;

    try {
        const response = await axios.get(apiUrl);
        const weatherData = response.data;
        
        // Extract relevant temperature data
        const temperatureData = {
            city: weatherData.location.name,
            country: weatherData.location.country,
            temperature: weatherData.current.temp_c,
            temperature_f: weatherData.current.temp_f,
            condition: weatherData.current.condition.text,
            humidity: weatherData.current.humidity,
            wind_speed: weatherData.current.wind_kph,
            last_updated: weatherData.current.last_updated
        };
        
        res.json(temperatureData);
    } catch (error) {
        console.error('Error fetching temperature data:', error);
        res.status(500).json({ error: 'Failed to fetch temperature data' });
    }
});


// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

// A simple GET route (can be removed if not needed)
app.get('/api', function(req, res) {
    console.log('GET request');
    res.send({ name: 'sam' });
});

app.listen(process.env.PORT || 3000, function() {
    console.log('================================');
    console.log('🚀 Server is running on port 3000');
    console.log('📡 API endpoints available:');
    console.log('   - GET /api/weather');
    console.log('   - GET /api/temperature?city=YourCity');
    console.log('   - GET /api');
    console.log('================================');
});