
'use strict';

const express = require('express');
const router = express.Router();

const aiController = require('../controllers/ai.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

// Generate AI business summary
router.post(
    '/businesses/:businessId/summary',
    authenticateToken,
    aiController.generateBusinessSummary
);

module.exports = router;
