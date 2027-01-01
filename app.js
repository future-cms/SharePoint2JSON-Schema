'use strict';

const path = require('node:path');
const express = require('express');
const cors = require('cors');
const OpenApiValidator = require('express-openapi-validator');
const apiConfig = require('./setups/config');
const admins = require('./controllers/Admins');
const developers = require('./controllers/Developers');

// Must match servers[0].url in api/openapi.yaml
const BASE_PATH = '/sabit/ConnectorAPI/1.0.0';

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Validates requests (and the API key) against the OpenAPI document
app.use(OpenApiValidator.middleware({
  apiSpec: path.join(__dirname, 'api/openapi.yaml'),
  validateRequests: { allowUnknownQueryParameters: true },
  validateResponses: false,
  validateFormats: false,
  validateSecurity: {
    handlers: {
      APIKeyHeader: (req) => req.get('API_KEY_AUTH') === apiConfig.default().API_KEY
    }
  }
}));

const router = express.Router();
router.get('/inventory', developers.searchInventory);
router.post('/inventory', admins.addInventory);
router.post('/uploadFile', admins.uploadFile);
app.use(BASE_PATH, router);

// Express recognises error handlers by their four arguments
app.use((err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    message: status >= 500 ? 'Internal Server Error' : err.message,
    errors: status >= 500 ? undefined : err.errors
  });
});

module.exports = app;
