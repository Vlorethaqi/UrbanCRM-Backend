
'use strict';

const express = require('express');
const router = express.Router();

const notificationController = require('../controllers/notification.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

router.use(authenticateToken);

router.get('/', notificationController.getMyNotifications);

router.patch('/:id/read', notificationController.markAsRead);

module.exports = router;
