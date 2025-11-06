const express = require('express');
const fs = require('fs');
const path = require('path');
const rateLimiter = require('./middleware/rateLimiter');
const { PORT } = require('./config/config')

const app = express();
app.use(express.json());


app.use(rateLimiter);

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

const controllerDir = path.join(__dirname, 'controller');
fs.readdirSync(controllerDir).forEach(file => {
    if (file.endsWith('Controller.js')) {
        const route = require(path.join(controllerDir, file));
        app.use('/', route);
    }
});

app.listen(PORT, () => {
    console.log('Server running on port '+ PORT);
});
