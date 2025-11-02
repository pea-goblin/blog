const config = require('./utils/config');
const express = require('express');
const mongoose = require('mongoose');
const logger = require('./utils/logger');
const blogRouter = require('./controllers/blogs');

const app = express();

mongoose
    .connect(config.MONGO_URI)
    .then(r => {
        logger.error("connected to mongodb ");
    })
    .catch(e => {
        logger.error("failed to connect to mongodb");
    })

app.use(express.json())

app.use('/api', blogRouter);


module.exports = app;