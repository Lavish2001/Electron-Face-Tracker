require("dotenv").config({ quiet: true });
require("./src/utils/global");

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const apiRouter = require('./src/routes/api');

const app = express();

getConfig("database")();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRouter);

// 404 Route
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Global Error Route
app.use((error, req, res, next) => {
    console.error(error);
    return res.status(500).json({
        success: false,
        message: "Interval Server Error"
    });
});

const { PORT } = getConfig();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});