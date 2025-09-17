require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const routes = require('./routes');
const ErrorHandler = require('./middlewares/ErrorHandler');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15*60*1000, max: 200 }));

app.use('/voting', routes);

// 404 and error
app.use(ErrorHandler.notFound);
app.use(ErrorHandler.handle);

module.exports = app;
